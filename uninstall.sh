#!/usr/bin/env bash
set -euo pipefail

ROUTER_HOST="${1:-root@192.168.8.1}"
echo "==> 正在从 ${ROUTER_HOST} 卸载校园网自动登录与后台管理页面..."

ssh -o StrictHostKeyChecking=accept-new "$ROUTER_HOST" '
set -e
rm -f \
  /usr/bin/campus-login \
  /etc/campus_auth.conf \
  /etc/campus_portal_state.json \
  /etc/hotplug.d/iface/99-campus-login \
  /etc/nginx/gl-conf.d/campus-auth.conf \
  /usr/share/gl-ngx/campus-auth-access.lua \
  /www/cgi-bin/campus-auth \
  /usr/share/oui/menu.d/campusauth.json \
  /www/views/gl-sdk4-ui-campusauth.common.js \
  /www/views/gl-sdk4-ui-campusauth.common.js.gz \
  /lib/upgrade/keep.d/campus-auth \
  /tmp/campus-login.log \
  /var/run/campus-login.lock

if [ -f /etc/crontabs/root ]; then
  sed -i "/campus-login/d" /etc/crontabs/root
  /etc/init.d/cron restart
fi

if [ -f /etc/sysupgrade.conf ]; then
  sed -i "/campus-login\|campus_auth\|campus_portal_state\|campus-auth\|campusauth/d" /etc/sysupgrade.conf
fi

if [ -f /etc/rc.local ]; then
  sed -i "/campus-login\|campus_auth/d" /etc/rc.local
fi

nginx -t && nginx -s reload
echo "==> 卸载完成。"
'
