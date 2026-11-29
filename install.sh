#!/usr/bin/env bash
set -euo pipefail

ROUTER_HOST="${1:-root@192.168.8.1}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FILES_DIR="${SCRIPT_DIR}/files"

if [ ! -d "$FILES_DIR" ]; then
  echo "错误：未找到 files 目录 (${FILES_DIR})" >&2
  exit 1
fi

echo "==> 正在向 ${ROUTER_HOST} 安装校园网自动登录与 GL.iNet 后台管理页面..."
echo "    (如提示输入密码，请输入路由器管理/SSH 密码)"

TMP_TAR="$(mktemp /tmp/glinet-campus-auth.XXXXXX.tar.gz)"
trap 'rm -f "$TMP_TAR"' EXIT

# 排除示例配置，避免覆盖路由器上已有凭据
COPYFILE_DISABLE=1 tar -C "$FILES_DIR" \
  --exclude='etc/campus_auth.conf.example' \
  --exclude='.DS_Store' \
  -czf "$TMP_TAR" .

ssh -o StrictHostKeyChecking=accept-new "$ROUTER_HOST" '
set -e
tar -C / -xzf -
chown -R root:root \
  /usr/bin/campus-login \
  /etc/hotplug.d/iface/99-campus-login \
  /etc/nginx/gl-conf.d/campus-auth.conf \
  /usr/share/gl-ngx/campus-auth-access.lua \
  /usr/share/oui/menu.d/campusauth.json \
  /www/cgi-bin/campus-auth \
  /www/views/gl-sdk4-ui-campusauth.common.js

gzip -c -f /www/views/gl-sdk4-ui-campusauth.common.js > /www/views/gl-sdk4-ui-campusauth.common.js.gz
chown root:root /www/views/gl-sdk4-ui-campusauth.common.js.gz
chmod 644 /www/views/gl-sdk4-ui-campusauth.common.js /www/views/gl-sdk4-ui-campusauth.common.js.gz

if [ ! -f /etc/campus_auth.conf ]; then
  cat << "CONF" > /etc/campus_auth.conf
# 校园网自动登录配置文件 (GL.iNet OpenWrt)
# 可通过路由器管理后台「应用程序 -> 校园网自动登录」修改

ENABLED=1
USERNAME=""
PASSWORD=""
CHECK_URL="http://www.msftconnecttest.com/connecttest.txt"
EXPECTED_BODY="Microsoft Connect Test"
TIMEOUT=8
CONF
fi
chown root:root /etc/campus_auth.conf
chmod 600 /etc/campus_auth.conf
chmod 755 /usr/bin/campus-login /www/cgi-bin/campus-auth /etc/hotplug.d/iface/99-campus-login

cat << "KEEP" > /lib/upgrade/keep.d/campus-auth
/lib/upgrade/keep.d/campus-auth
/usr/bin/campus-login
/etc/campus_auth.conf
/etc/campus_portal_state.json
/etc/hotplug.d/iface/99-campus-login
/etc/nginx/gl-conf.d/campus-auth.conf
/usr/share/gl-ngx/campus-auth-access.lua
/www/cgi-bin/campus-auth
/usr/share/oui/menu.d/campusauth.json
/www/views/gl-sdk4-ui-campusauth.common.js
/www/views/gl-sdk4-ui-campusauth.common.js.gz
KEEP
chmod 644 /lib/upgrade/keep.d/campus-auth

for f in \
  /lib/upgrade/keep.d/campus-auth \
  /usr/bin/campus-login \
  /etc/campus_auth.conf \
  /etc/campus_portal_state.json \
  /etc/hotplug.d/iface/99-campus-login \
  /etc/nginx/gl-conf.d/campus-auth.conf \
  /usr/share/gl-ngx/campus-auth-access.lua \
  /www/cgi-bin/campus-auth \
  /usr/share/oui/menu.d/campusauth.json \
  /www/views/gl-sdk4-ui-campusauth.common.js \
  /www/views/gl-sdk4-ui-campusauth.common.js.gz; do
  grep -qxF "$f" /etc/sysupgrade.conf 2>/dev/null || echo "$f" >> /etc/sysupgrade.conf
done

grep -q /usr/bin/campus-login /etc/crontabs/root 2>/dev/null || echo "* * * * * /usr/bin/campus-login >/dev/null 2>&1" >> /etc/crontabs/root
/etc/init.d/cron restart

if [ -f /etc/rc.local ] && ! grep -q "campus-login" /etc/rc.local; then
  sed -i "/^exit 0/i\\
# Ensure campus-login permissions and cron entry survive firmware upgrades\\
chmod 755 /usr/bin/campus-login /www/cgi-bin/campus-auth /etc/hotplug.d/iface/99-campus-login 2>/dev/null\\
chmod 600 /etc/campus_auth.conf 2>/dev/null\\
grep -q /usr/bin/campus-login /etc/crontabs/root 2>/dev/null || { echo \"* * * * * /usr/bin/campus-login >/dev/null 2>&1\" >> /etc/crontabs/root; /etc/init.d/cron restart; }\\
" /etc/rc.local
fi

nginx -t && nginx -s reload
echo "==> 安装完成！打开路由器后台「应用程序 -> 校园网自动登录」即可配置账号密码。"
' < "$TMP_TAR"
