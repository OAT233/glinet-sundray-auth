(function () {
  var STYLE_ID = "gl-campusauth-style-v4";

  function injectStyle() {
    if (typeof document === "undefined") return;
    ["gl-campusauth-style", "gl-campusauth-style-v2", "gl-campusauth-style-v3"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      "@keyframes ca-pulse { 0% { transform: scale(1); opacity: 0.7; } 70% { transform: scale(2); opacity: 0; } 100% { transform: scale(2); opacity: 0; } }",
      "@keyframes ca-fade-in { from { opacity: 0; transform: translateY(6px) scale(0.985); } to { opacity: 1; transform: translateY(0) scale(1); } }",
      ".ca-page { padding-bottom: 28px; color: var(--text-regular, #333); }",
      /* Seamless native-style card (no nested padding frame) */
      ".ca-card { margin-bottom: 18px; border-radius: 8px; overflow: hidden; background: var(--background-card, #fff); border: 1px solid var(--divider, rgba(128,128,128,0.14)); box-shadow: 0 4px 16px var(--shadow, rgba(15,23,42,0.06)); }",
      ".ca-card-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; padding: 12px 22px; background: var(--background-title, #f8fafc); border-bottom: 1px solid var(--divider, rgba(128,128,128,0.14)); }",
      ".ca-card-title-wrap { display: flex; align-items: center; gap: 10px; min-width: 0; }",
      ".ca-card-title { font-size: 15px; font-weight: 600; color: var(--text-title, #1e293b); margin: 0; letter-spacing: 0.01em; }",
      ".ca-card-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }",
      ".ca-card-body { padding: 20px 22px; background: var(--background-card, #fff); }",
      /* Pill badge */
      ".ca-pill { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; line-height: 1.4; white-space: nowrap; }",
      ".ca-pill.online { background: var(--success-background, rgba(16,185,129,0.12)); color: var(--success, #10b981); }",
      ".ca-pill.portal { background: var(--warning-background, rgba(245,158,11,0.14)); color: var(--warning, #d97706); }",
      ".ca-pill.error { background: var(--error-background, rgba(239,68,68,0.13)); color: var(--error, #ef4444); }",
      ".ca-pill.unknown, .ca-pill.neutral { background: var(--background-badge, rgba(148,163,184,0.16)); color: var(--text-weak, #64748b); font-weight: 500; }",
      ".ca-pill.unsaved { background: var(--warning-background, rgba(245,158,11,0.15)); color: var(--warning, #d97706); }",
      /* Pulse status dot */
      ".ca-dot-wrap { position: relative; width: 9px; height: 9px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }",
      ".ca-dot-core { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }",
      ".ca-dot-ring { position: absolute; inset: 0; border-radius: 50%; background: currentColor; animation: ca-pulse 2.2s ease-out infinite; }",
      /* Overview 3-column metrics */
      ".ca-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }",
      ".ca-metric { position: relative; overflow: hidden; padding: 18px 20px; border-radius: 8px; background: var(--background-title, #f8fafc); border: 1px solid var(--divider, rgba(148,163,184,0.18)); display: flex; flex-direction: column; justify-content: space-between; gap: 10px; min-width: 0; transition: border-color 0.2s ease; }",
      ".ca-metric:hover { border-color: var(--border, rgba(148,163,184,0.38)); }",
      ".ca-metric-bg { position: absolute; right: -8px; bottom: -14px; width: 88px; height: 88px; pointer-events: none; z-index: 0; opacity: 0.08; color: var(--text-weak, #64748b); transform: rotate(-6deg); transition: transform 0.25s ease, opacity 0.25s ease; }",
      ".ca-metric:hover .ca-metric-bg { transform: rotate(-3deg) scale(1.04); opacity: 0.11; }",
      ".ca-metric-bg.online { color: var(--success, #10b981); opacity: 0.1; }",
      ".ca-metric-bg.portal { color: var(--warning, #d97706); opacity: 0.11; }",
      ".ca-metric-bg.error { color: var(--error, #ef4444); opacity: 0.1; }",
      ".ca-metric-bg.accent { color: var(--primary, #2563eb); opacity: 0.08; }",
      ".ca-metric-head { position: relative; z-index: 1; font-size: 12.5px; font-weight: 500; color: var(--text-weak, #64748b); }",
      ".ca-metric-value { position: relative; z-index: 1; font-size: 20px; font-weight: 700; line-height: 1.25; color: var(--text-strong, #0f172a); letter-spacing: -0.01em; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".ca-metric-value.online { color: var(--success, #10b981); }",
      ".ca-metric-value.portal { color: var(--warning, #d97706); }",
      ".ca-metric-value.error { color: var(--error, #ef4444); }",
      ".ca-metric-value.paused { color: var(--text-weak, #64748b); }",
      ".ca-metric-meta { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 3px; font-size: 12.5px; line-height: 1.5; color: var(--text-weak, #64748b); font-variant-numeric: tabular-nums; }",
      ".ca-metric-line { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".ca-metric-line-wrap { word-break: break-word; }",
      /* Buttons */
      ".ca-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 34px; padding: 0 14px; border-radius: 6px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1px solid var(--border, rgba(148,163,184,0.35)); background: var(--background-card, #fff); color: var(--text-regular, #334155); transition: all 0.16s ease; white-space: nowrap; box-sizing: border-box; }",
      ".ca-btn:hover:not(:disabled) { border-color: var(--primary, #2563eb); color: var(--primary, #2563eb); }",
      ".ca-btn:disabled { opacity: 0.5; cursor: not-allowed; }",
      ".ca-btn.primary { background: var(--primary, #2563eb); border-color: var(--primary, #2563eb); color: #fff; }",
      ".ca-btn.primary:hover:not(:disabled) { background: var(--primary-hover, #1d4ed8); border-color: var(--primary-hover, #1d4ed8); color: #fff; }",
      ".ca-btn.success { background: var(--success, #10b981); border-color: var(--success, #10b981); color: #fff; }",
      ".ca-btn.success:hover:not(:disabled) { background: var(--success-hover, #059669); border-color: var(--success-hover, #059669); color: #fff; }",
      ".ca-btn.danger-soft { border-color: rgba(239,68,68,0.4); color: var(--error, #ef4444); background: var(--error-background, rgba(239,68,68,0.06)); }",
      ".ca-btn.danger-soft:hover:not(:disabled) { background: var(--error, #ef4444); border-color: var(--error, #ef4444); color: #fff; }",
      ".ca-btn.danger { background: var(--error, #ef4444); border-color: var(--error, #ef4444); color: #fff; }",
      ".ca-btn.danger:hover:not(:disabled) { background: var(--error-hover, #dc2626); border-color: var(--error-hover, #dc2626); color: #fff; }",
      ".ca-btn.sm { height: 31px; padding: 0 12px; font-size: 12.5px; }",
      /* Banner */
      ".ca-banner { margin-top: 16px; padding: 11px 14px; border-radius: 6px; font-size: 13px; line-height: 1.55; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; animation: ca-fade-in 0.2s ease; }",
      ".ca-banner.success { background: var(--success-background, rgba(16,185,129,0.1)); color: var(--success, #059669); border: 1px solid rgba(16,185,129,0.24); }",
      ".ca-banner.error { background: var(--error-background, rgba(239,68,68,0.1)); color: var(--error, #dc2626); border: 1px solid rgba(239,68,68,0.24); }",
      ".ca-banner.info { background: var(--primary-background, rgba(37,99,235,0.09)); color: var(--primary, #2563eb); border: 1px solid rgba(37,99,235,0.2); }",
      ".ca-banner-text { white-space: pre-wrap; word-break: break-all; flex: 1; }",
      ".ca-banner-close { background: none; border: none; color: inherit; opacity: 0.7; cursor: pointer; font-size: 16px; line-height: 1; padding: 0 2px; }",
      ".ca-banner-close:hover { opacity: 1; }",
      /* Form */
      ".ca-form-list { list-style: none; margin: 0; padding: 0; }",
      ".ca-form-row { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid var(--divider, rgba(148,163,184,0.14)); }",
      ".ca-form-row:first-child { padding-top: 2px; }",
      ".ca-form-row:last-child { border-bottom: none; padding-bottom: 4px; }",
      ".ca-field-meta { width: 220px; flex-shrink: 0; }",
      ".ca-field-label { display: block; font-size: 14px; font-weight: 500; color: var(--text-title, #1e293b); }",
      ".ca-field-hint { display: block; font-size: 12px; color: var(--text-weak, #64748b); margin-top: 3px; line-height: 1.45; }",
      ".ca-field-ctrl { flex: 1; max-width: 440px; display: flex; align-items: center; justify-content: flex-end; }",
      ".ca-input-box { position: relative; width: 100%; display: flex; align-items: center; }",
      ".ca-input { width: 100%; height: 38px; padding: 0 12px; border-radius: 6px; border: 1px solid var(--border, rgba(148,163,184,0.36)); background: var(--background-card, #fff); color: var(--text-regular, #1e293b); font-size: 14px; outline: none; box-sizing: border-box; transition: border-color 0.18s, box-shadow 0.18s; }",
      ".ca-input:focus { border-color: var(--primary, #2563eb); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.13); }",
      ".ca-input.with-icon { padding-right: 40px; }",
      ".ca-input-btn { position: absolute; right: 5px; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; background: transparent; border: none; border-radius: 5px; color: var(--icon, #64748b); cursor: pointer; }",
      ".ca-input-btn:hover { color: var(--primary, #2563eb); background: var(--background-title, rgba(148,163,184,0.12)); }",
      /* Advanced panel */
      ".ca-adv-bar { margin-top: 12px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }",
      ".ca-link-btn { background: none; border: none; padding: 4px 0; color: var(--text-button, var(--primary, #2563eb)); cursor: pointer; font-size: 13px; display: inline-flex; align-items: center; gap: 5px; }",
      ".ca-link-btn:hover { color: var(--text-button-hover, var(--primary-hover, #1d4ed8)); text-decoration: underline; }",
      ".ca-adv-panel { margin-top: 12px; padding: 10px 18px; border-radius: 8px; background: var(--background-title, #f8fafc); border: 1px solid var(--divider, rgba(148,163,184,0.16)); }",
      ".ca-form-footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--divider, rgba(148,163,184,0.14)); }",
      ".ca-form-footer-btns { display: flex; flex-wrap: wrap; gap: 10px; }",
      ".ca-form-footer-note { font-size: 12px; color: var(--text-weak, #64748b); }",
      /* Structured log list */
      ".ca-log-wrap { border-radius: 8px; background: var(--background-collapse, #f1f5f9); border: 1px solid var(--divider, rgba(148,163,184,0.16)); max-height: 290px; overflow-y: auto; padding: 6px 0; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; }",
      ".ca-log-line { display: flex; align-items: flex-start; gap: 12px; padding: 5px 14px; line-height: 1.55; border-left: 3px solid transparent; }",
      ".ca-log-line:hover { background: rgba(148,163,184,0.08); }",
      ".ca-log-line.ok { border-left-color: var(--success, #10b981); }",
      ".ca-log-line.err { border-left-color: var(--error, #ef4444); background: rgba(239,68,68,0.04); }",
      ".ca-log-line.info { border-left-color: var(--primary, #2563eb); }",
      ".ca-log-ts { color: var(--text-weak, #64748b); flex-shrink: 0; user-select: none; }",
      ".ca-log-msg { color: var(--text-regular, #1e293b); word-break: break-all; white-space: pre-wrap; flex: 1; }",
      ".ca-log-line.ok .ca-log-msg { color: var(--success, #059669); }",
      ".ca-log-line.err .ca-log-msg { color: var(--error, #dc2626); }",
      ".ca-log-empty { padding: 28px 16px; text-align: center; color: var(--text-weak, #64748b); font-size: 13px; font-family: inherit; }",
      ".ca-auto-refresh { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--text-weak, #64748b); cursor: pointer; user-select: none; margin-right: 4px; }",
      ".ca-auto-refresh input { accent-color: var(--primary, #2563eb); cursor: pointer; }",
      /* Modal */
      ".ca-modal-mask { position: fixed; inset: 0; z-index: 9999; background: var(--mask, rgba(15,23,42,0.45)); backdrop-filter: blur(2px); display: flex; align-items: center; justify-content: center; padding: 16px; }",
      ".ca-modal { width: 100%; max-width: 430px; border-radius: 10px; background: var(--background-card, #fff); color: var(--text-regular, #334155); box-shadow: 0 20px 48px rgba(0,0,0,0.28); overflow: hidden; animation: ca-fade-in 0.18s ease; border: 1px solid var(--divider, rgba(148,163,184,0.2)); }",
      ".ca-modal-head { padding: 18px 20px 12px; font-size: 16px; font-weight: 600; color: var(--text-title, #0f172a); display: flex; align-items: center; gap: 8px; }",
      ".ca-modal-body { padding: 0 20px 18px; font-size: 13.5px; line-height: 1.6; color: var(--text-regular, #475569); }",
      ".ca-modal-check { margin-top: 14px; padding: 10px 12px; border-radius: 6px; background: var(--background-title, #f8fafc); display: flex; align-items: flex-start; gap: 8px; cursor: pointer; font-size: 13px; color: var(--text-title, #1e293b); border: 1px solid var(--divider, rgba(148,163,184,0.14)); }",
      ".ca-modal-check input { margin-top: 2px; accent-color: var(--primary, #2563eb); cursor: pointer; }",
      ".ca-modal-foot { padding: 14px 20px; background: var(--background-title, #f8fafc); border-top: 1px solid var(--divider, rgba(148,163,184,0.14)); display: flex; justify-content: flex-end; gap: 10px; }",
      "@media screen and (max-width: 960px) {",
      "  .ca-metrics { grid-template-columns: 1fr; }",
      "}",
      "@media screen and (max-width: 680px) {",
      "  .ca-card-header { padding: 12px 16px; }",
      "  .ca-card-body { padding: 16px; }",
      "  .ca-form-row { flex-direction: column; align-items: stretch; gap: 8px; }",
      "  .ca-field-meta { width: auto; }",
      "  .ca-field-ctrl { max-width: none; justify-content: flex-start; }",
      "  .ca-log-line { flex-direction: column; gap: 2px; }",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function svgIcon(h, paths, size, cls, strokeWidth) {
    return h("svg", {
      staticClass: cls || "",
      attrs: {
        width: String(size || 16),
        height: String(size || 16),
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": String(strokeWidth || 2),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true"
      }
    }, paths);
  }

  function renderGlobeBg(h, toneClass) {
    return svgIcon(h, [
      h("circle", { attrs: { cx: "12", cy: "12", r: "10" } }),
      h("line", { attrs: { x1: "2", y1: "12", x2: "22", y2: "12" } }),
      h("path", { attrs: { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" } })
    ], 88, "ca-metric-bg " + (toneClass || ""), 1.35);
  }

  function renderShieldBg(h, toneClass) {
    return svgIcon(h, [
      h("path", { attrs: { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" } }),
      h("polyline", { attrs: { points: "9 12 11 14 15 10" } })
    ], 88, "ca-metric-bg " + (toneClass || ""), 1.35);
  }

  function renderUserBg(h) {
    return svgIcon(h, [
      h("path", { attrs: { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" } }),
      h("circle", { attrs: { cx: "12", cy: "7", r: "4" } })
    ], 88, "ca-metric-bg accent", 1.35);
  }

  function renderEyeIcon(h, visible) {
    return svgIcon(h, visible ? [
      h("path", { attrs: { d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" } }),
      h("path", { attrs: { d: "M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" } }),
      h("line", { attrs: { x1: "1", y1: "1", x2: "23", y2: "23" } })
    ] : [
      h("path", { attrs: { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" } }),
      h("circle", { attrs: { cx: "12", cy: "12", r: "3" } })
    ], 17);
  }

  return {
    name: "campusauth",
    data: function () {
      return {
        loading: true,
        saving: false,
        testing: false,
        loggingOut: false,
        refreshing: false,
        showPassword: false,
        showAdvanced: false,
        autoRefresh: false,
        autoRefreshTimer: null,
        showLogoutModal: false,
        logoutDisableAuto: true,
        savedSnapshot: "",
        form: {
          enabled: true,
          username: "",
          password: "",
          check_url: "http://www.msftconnecttest.com/connecttest.txt",
          expected_body: "Microsoft Connect Test",
          timeout: 8
        },
        portal: {
          userip: "",
          portal_host: "",
          updated_at: ""
        },
        status: {
          state: "unknown",
          label: "正在检测...",
          detail: ""
        },
        logs: "",
        notice: null
      };
    },
    computed: {
      isDirty: function () {
        if (!this.savedSnapshot) return false;
        return this.serializeForm(this.form) !== this.savedSnapshot;
      },
      parsedLogs: function () {
        if (!this.logs) return [];
        return this.logs.split("\n").filter(function (l) { return l.trim().length > 0; }).map(function (line, idx) {
          var m = line.match(/^\[([^\]]+)\]\s*(.*)$/);
          var ts = m ? m[1] : "";
          var msg = m ? m[2] : line;
          var level = "";
          if (/成功|通过/.test(msg)) level = "ok";
          else if (/失败|异常|错误|尚未配置|未生效|缺少/.test(msg)) level = "err";
          else if (/开始自动登录|登出|发送/.test(msg)) level = "info";
          return { id: idx, ts: ts, msg: msg, level: level };
        });
      }
    },
    created: function () {
      injectStyle();
      this.fetchData();
      if (typeof window !== "undefined") {
        window.addEventListener("keydown", this.handleKeydown);
      }
    },
    beforeDestroy: function () {
      this.stopAutoRefresh();
      if (typeof window !== "undefined") {
        window.removeEventListener("keydown", this.handleKeydown);
      }
    },
    methods: {
      serializeForm: function (f) {
        return JSON.stringify({
          enabled: !!f.enabled,
          username: String(f.username || "").trim(),
          password: String(f.password || ""),
          check_url: String(f.check_url || "").trim(),
          expected_body: String(f.expected_body || "").trim(),
          timeout: Number(f.timeout) || 8
        });
      },
      handleKeydown: function (e) {
        if (e.key === "Escape" && this.showLogoutModal && !this.loggingOut) {
          this.showLogoutModal = false;
        }
      },
      toggleAutoRefresh: function (val) {
        this.autoRefresh = !!val;
        this.stopAutoRefresh();
        if (this.autoRefresh) {
          var self = this;
          this.autoRefreshTimer = setInterval(function () {
            if (!self.refreshing && !self.saving && !self.testing && !self.loggingOut) {
              self.handleRefresh(true);
            }
          }, 15000);
        }
      },
      stopAutoRefresh: function () {
        if (this.autoRefreshTimer) {
          clearInterval(this.autoRefreshTimer);
          this.autoRefreshTimer = null;
        }
      },
      notify: function (type, text) {
        this.notice = { type: type, text: text };
        if (this.$message && typeof this.$message[type] === "function") {
          this.$message[type](text.split("\n")[0]);
        }
      },
      apiRequest: function (method, body) {
        var opts = {
          method: method,
          credentials: "same-origin",
          headers: { "Accept": "application/json" }
        };
        if (body !== undefined) {
          opts.headers["Content-Type"] = "application/json";
          opts.body = JSON.stringify(body);
        }
        return fetch("/api/campus-auth", opts).then(function (resp) {
          if (resp.status === 401) {
            throw new Error("登录会话已过期，请刷新页面重新登录路由器后台");
          }
          return resp.json().then(function (data) {
            if (!resp.ok && !data.error) {
              throw new Error("请求失败 (HTTP " + resp.status + ")");
            }
            return data;
          });
        });
      },
      applyResponseMeta: function (data) {
        if (data.config) {
          this.form = Object.assign({}, this.form, data.config);
          this.savedSnapshot = this.serializeForm(this.form);
        }
        if (data.portal) this.portal = Object.assign({}, this.portal, data.portal);
        if (data.status) this.status = data.status;
        if (typeof data.logs === "string") {
          this.logs = data.logs;
          this.scrollLogToBottom();
        }
      },
      fetchData: function () {
        var self = this;
        self.loading = true;
        self.apiRequest("GET").then(function (data) {
          self.applyResponseMeta(data);
        }).catch(function (err) {
          self.notify("error", err.message || "加载配置失败");
        }).finally(function () {
          self.loading = false;
        });
      },
      handleRefresh: function (silent) {
        var self = this;
        self.refreshing = true;
        self.apiRequest("POST", { action: "status" }).then(function (data) {
          self.applyResponseMeta(data);
        }).catch(function (err) {
          if (!silent) self.notify("error", err.message || "刷新状态失败");
        }).finally(function () {
          self.refreshing = false;
        });
      },
      handleSave: function (testNow) {
        var self = this;
        if (self.form.enabled && (!self.form.username.trim() || !self.form.password)) {
          self.notify("error", "启用自动登录时，校园网账号和密码不能为空");
          return;
        }
        self.saving = true;
        self.notice = null;
        self.apiRequest("POST", {
          action: "save",
          enabled: !!self.form.enabled,
          username: self.form.username.trim(),
          password: self.form.password,
          check_url: self.form.check_url.trim(),
          expected_body: self.form.expected_body.trim(),
          timeout: Number(self.form.timeout) || 8,
          test_now: !!testNow
        }).then(function (data) {
          if (!data.ok) throw new Error(data.error || "保存失败");
          self.applyResponseMeta(data);
          var msg = data.output ? ("配置已保存\n" + data.output) : "配置已保存并生效";
          self.notify("success", msg);
        }).catch(function (err) {
          self.notify("error", err.message || "保存失败");
        }).finally(function () {
          self.saving = false;
        });
      },
      handleTestLogin: function () {
        var self = this;
        self.testing = true;
        self.notice = null;
        self.apiRequest("POST", { action: "login" }).then(function (data) {
          self.applyResponseMeta(data);
          if (data.ok) {
            self.notify("success", data.output || "当前网络已正常联网");
          } else {
            self.notify("error", data.output || data.error || "认证未通过，请查看日志");
          }
        }).catch(function (err) {
          self.notify("error", err.message || "触发登录失败");
        }).finally(function () {
          self.testing = false;
        });
      },
      openLogoutModal: function () {
        this.logoutDisableAuto = true;
        this.showLogoutModal = true;
      },
      confirmLogout: function () {
        var self = this;
        self.loggingOut = true;
        self.notice = null;
        self.apiRequest("POST", {
          action: "logout",
          disable_auto: !!self.logoutDisableAuto
        }).then(function (data) {
          self.applyResponseMeta(data);
          self.showLogoutModal = false;
          if (data.ok) {
            var tip = self.logoutDisableAuto
              ? "\n（已同步关闭自动登录开关，恢复上网时请重新开启或点击「立即登录」）"
              : "\n（自动登录仍保持开启，约 1 分钟内会自动重新认证）";
            self.notify("info", (data.output || "校园网已登出") + tip);
          } else {
            self.notify("error", data.output || data.error || "登出失败，请查看日志");
          }
        }).catch(function (err) {
          self.showLogoutModal = false;
          self.notify("error", err.message || "登出请求失败");
        }).finally(function () {
          self.loggingOut = false;
        });
      },
      handleResetDefaults: function () {
        this.form.check_url = "http://www.msftconnecttest.com/connecttest.txt";
        this.form.expected_body = "Microsoft Connect Test";
        this.form.timeout = 8;
      },
      handleCopyLogs: function () {
        var self = this;
        if (!self.logs) return;
        if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(self.logs).then(function () {
            self.notify("info", "日志已复制到剪贴板");
          }).catch(function () {
            self.notify("error", "浏览器限制无法自动复制，请手动选中复制");
          });
        } else {
          self.notify("error", "当前浏览器上下文不支持剪贴板 API，请手动选中复制");
        }
      },
      handleClearLog: function () {
        var self = this;
        self.apiRequest("POST", { action: "clear_log" }).then(function (data) {
          if (data.ok) {
            self.logs = "";
            self.notify("info", "运行日志已清空");
          }
        }).catch(function (err) {
          self.notify("error", err.message || "清空日志失败");
        });
      },
      scrollLogToBottom: function () {
        var self = this;
        self.$nextTick(function () {
          var el = self.$refs.logBox;
          if (el) el.scrollTop = el.scrollHeight;
        });
      }
    },
    render: function (h) {
      var self = this;
      var busy = self.saving || self.testing || self.loggingOut || self.loading;
      var state = self.status.state || "unknown";
      var isOnline = state === "online";

      var statusDot = h("span", { staticClass: "ca-dot-wrap" }, [
        isOnline || state === "portal" ? h("span", { staticClass: "ca-dot-ring" }) : null,
        h("span", { staticClass: "ca-dot-core" })
      ]);

      /* Card 1: Status Dashboard */
      var overviewCard = h("section", { staticClass: "ca-card" }, [
        h("div", { staticClass: "ca-card-header" }, [
          h("div", { staticClass: "ca-card-title-wrap" }, [
            h("h3", { staticClass: "ca-card-title" }, "状态概览"),
            h("span", { staticClass: "ca-pill", class: state }, [
              statusDot,
              self.status.label || "检测中"
            ])
          ]),
          h("div", { staticClass: "ca-card-actions" }, [
            h("button", {
              staticClass: "ca-btn sm",
              attrs: { type: "button", disabled: self.refreshing || self.loading },
              on: { click: function () { self.handleRefresh(false); } }
            }, self.refreshing ? "检测中..." : "刷新状态"),
            h("button", {
              staticClass: isOnline ? "ca-btn sm" : "ca-btn sm success",
              attrs: { type: "button", disabled: busy },
              on: { click: self.handleTestLogin }
            }, self.testing ? "登录中..." : "立即登录"),
            h("button", {
              staticClass: "ca-btn sm danger-soft",
              attrs: { type: "button", disabled: busy },
              on: { click: self.openLogoutModal }
            }, self.loggingOut ? "登出中..." : "登出校园网")
          ])
        ]),
        h("div", { staticClass: "ca-card-body" }, [
          h("div", { staticClass: "ca-metrics" }, [
            /* Metric 1: Connectivity */
            h("div", { staticClass: "ca-metric" }, [
              renderGlobeBg(h, state),
              h("div", { staticClass: "ca-metric-head" }, "外网连通性"),
              h("div", { staticClass: "ca-metric-value", class: state }, self.status.label || "检测中"),
              h("div", { staticClass: "ca-metric-meta" }, [
                h("div", { staticClass: "ca-metric-line-wrap" },
                  isOnline
                    ? "当前可正常访问互联网"
                    : (state === "portal" ? "检测到校园网认证跳转，等待登录" : (self.status.detail || "正在等待探测结果"))
                )
              ])
            ]),
            /* Metric 2: Daemon status */
            h("div", { staticClass: "ca-metric" }, [
              renderShieldBg(h, self.form.enabled ? "online" : ""),
              h("div", { staticClass: "ca-metric-head" }, "后台自动守护"),
              h("div", {
                staticClass: "ca-metric-value",
                class: self.form.enabled ? "online" : "paused"
              }, self.form.enabled ? "运行中" : "已暂停"),
              h("div", { staticClass: "ca-metric-meta" }, [
                h("div", { staticClass: "ca-metric-line-wrap" },
                  self.form.enabled
                    ? "每 1 分钟自动巡检，断线或重启后自动重连"
                    : "定时自动重连已暂停，可在下方重新开启"
                )
              ])
            ]),
            /* Metric 3: Session info (two clean lines) */
            h("div", { staticClass: "ca-metric" }, [
              renderUserBg(h),
              h("div", { staticClass: "ca-metric-head" }, "认证会话信息"),
              h("div", { staticClass: "ca-metric-value" }, self.form.username ? self.form.username : "未设置账号"),
              h("div", { staticClass: "ca-metric-meta" }, [
                h("div", { staticClass: "ca-metric-line" }, "出口 IP：" + (self.portal.userip || "待首次认证记录")),
                h("div", { staticClass: "ca-metric-line" }, "最近认证：" + (self.portal.updated_at || "暂无记录"))
              ])
            ])
          ]),
          self.notice ? h("div", { staticClass: "ca-banner", class: self.notice.type }, [
            h("div", { staticClass: "ca-banner-text" }, self.notice.text),
            h("button", {
              staticClass: "ca-banner-close",
              attrs: { type: "button", "aria-label": "关闭提示" },
              on: { click: function () { self.notice = null; } }
            }, "×")
          ]) : null
        ])
      ]);

      /* Card 2: Account & Settings Form */
      var formRows = [
        h("li", { staticClass: "ca-form-row" }, [
          h("div", { staticClass: "ca-field-meta" }, [
            h("label", { staticClass: "ca-field-label", attrs: { for: "ca-username" } }, "校园网账号"),
            h("span", { staticClass: "ca-field-hint" }, "用于网页认证的学号、工号或手机号")
          ]),
          h("div", { staticClass: "ca-field-ctrl" }, [
            h("div", { staticClass: "ca-input-box" }, [
              h("input", {
                staticClass: "ca-input",
                attrs: {
                  id: "ca-username",
                  type: "text",
                  autocomplete: "username",
                  placeholder: "请输入校园网账号"
                },
                domProps: { value: self.form.username },
                on: { input: function (e) { self.form.username = e.target.value; } }
              })
            ])
          ])
        ]),
        h("li", { staticClass: "ca-form-row" }, [
          h("div", { staticClass: "ca-field-meta" }, [
            h("label", { staticClass: "ca-field-label", attrs: { for: "ca-password" } }, "校园网密码"),
            h("span", { staticClass: "ca-field-hint" }, "仅保存在路由器本地 /etc/campus_auth.conf (600)")
          ]),
          h("div", { staticClass: "ca-field-ctrl" }, [
            h("div", { staticClass: "ca-input-box" }, [
              h("input", {
                staticClass: "ca-input with-icon",
                attrs: {
                  id: "ca-password",
                  type: self.showPassword ? "text" : "password",
                  autocomplete: "current-password",
                  placeholder: "请输入校园网密码"
                },
                domProps: { value: self.form.password },
                on: { input: function (e) { self.form.password = e.target.value; } }
              }),
              h("button", {
                staticClass: "ca-input-btn",
                attrs: {
                  type: "button",
                  title: self.showPassword ? "隐藏密码" : "显示密码",
                  "aria-label": self.showPassword ? "隐藏密码" : "显示密码"
                },
                on: { click: function () { self.showPassword = !self.showPassword; } }
              }, [renderEyeIcon(h, self.showPassword)])
            ])
          ])
        ])
      ];

      var advPanel = self.showAdvanced ? h("div", { staticClass: "ca-adv-panel" }, [
        h("ul", { staticClass: "ca-form-list" }, [
          h("li", { staticClass: "ca-form-row" }, [
            h("div", { staticClass: "ca-field-meta" }, [
              h("label", { staticClass: "ca-field-label", attrs: { for: "ca-check-url" } }, "连通性检测地址"),
              h("span", { staticClass: "ca-field-hint" }, "必须为明文 HTTP 地址，用于触发校园网重定向")
            ]),
            h("div", { staticClass: "ca-field-ctrl" }, [
              h("input", {
                staticClass: "ca-input",
                attrs: { id: "ca-check-url", type: "url", placeholder: "http://www.msftconnecttest.com/connecttest.txt" },
                domProps: { value: self.form.check_url },
                on: { input: function (e) { self.form.check_url = e.target.value; } }
              })
            ])
          ]),
          h("li", { staticClass: "ca-form-row" }, [
            h("div", { staticClass: "ca-field-meta" }, [
              h("label", { staticClass: "ca-field-label", attrs: { for: "ca-expected" } }, "预期正常响应文本"),
              h("span", { staticClass: "ca-field-hint" }, "检测到该内容即视为已通过校园网认证")
            ]),
            h("div", { staticClass: "ca-field-ctrl" }, [
              h("input", {
                staticClass: "ca-input",
                attrs: { id: "ca-expected", type: "text", placeholder: "Microsoft Connect Test" },
                domProps: { value: self.form.expected_body },
                on: { input: function (e) { self.form.expected_body = e.target.value; } }
              })
            ])
          ]),
          h("li", { staticClass: "ca-form-row" }, [
            h("div", { staticClass: "ca-field-meta" }, [
              h("label", { staticClass: "ca-field-label", attrs: { for: "ca-timeout" } }, "单次请求超时 (秒)"),
              h("span", { staticClass: "ca-field-hint" }, "可选范围 3 - 30 秒，默认 8 秒")
            ]),
            h("div", { staticClass: "ca-field-ctrl" }, [
              h("input", {
                staticClass: "ca-input",
                attrs: { id: "ca-timeout", type: "number", min: 3, max: 30 },
                domProps: { value: self.form.timeout },
                on: { input: function (e) { self.form.timeout = e.target.value; } }
              })
            ])
          ])
        ])
      ]) : null;

      var configCard = h("section", { staticClass: "ca-card" }, [
        h("div", { staticClass: "ca-card-header" }, [
          h("div", { staticClass: "ca-card-title-wrap" }, [
            h("h3", { staticClass: "ca-card-title" }, "账号与策略配置"),
            self.isDirty ? h("span", { staticClass: "ca-pill unsaved" }, "有未保存修改") : null
          ]),
          h("div", { staticClass: "ca-card-actions" }, [
            h("label", {
              attrs: { for: "ca-enabled" },
              style: { fontSize: "13px", color: "var(--text-weak, #64748b)", cursor: "pointer" }
            }, "启用自动登录"),
            h("gl-switch", {
              attrs: { id: "ca-enabled", size: "small" },
              props: { value: self.form.enabled },
              on: {
                input: function (val) { self.form.enabled = val; },
                change: function (val) { self.form.enabled = val; }
              }
            })
          ])
        ]),
        h("div", { staticClass: "ca-card-body" }, [
          h("form", {
            on: {
              submit: function (e) {
                e.preventDefault();
                self.handleSave(false);
              }
            }
          }, [
            h("ul", { staticClass: "ca-form-list" }, formRows),
            h("div", { staticClass: "ca-adv-bar" }, [
              h("button", {
                staticClass: "ca-link-btn",
                attrs: { type: "button" },
                on: { click: function () { self.showAdvanced = !self.showAdvanced; } }
              }, self.showAdvanced ? "收起高级设置 ▲" : "展开高级设置 ▼"),
              self.showAdvanced ? h("button", {
                staticClass: "ca-link-btn",
                attrs: { type: "button" },
                on: { click: self.handleResetDefaults }
              }, "恢复默认检测参数") : null
            ]),
            advPanel,
            h("div", { staticClass: "ca-form-footer" }, [
              h("div", { staticClass: "ca-form-footer-btns" }, [
                h("button", {
                  staticClass: "ca-btn primary",
                  attrs: { type: "submit", disabled: busy }
                }, self.saving ? "保存中..." : "保存配置"),
                h("button", {
                  staticClass: "ca-btn",
                  attrs: { type: "button", disabled: busy },
                  on: { click: function () { self.handleSave(true); } }
                }, self.saving ? "处理中..." : "保存并立即检测登录")
              ]),
              h("span", { staticClass: "ca-form-footer-note" }, "修改后点击保存立即生效，支持固件保留设置升级")
            ])
          ])
        ])
      ]);

      /* Card 3: Structured Runtime Logs */
      var logContent = self.parsedLogs.length > 0
        ? self.parsedLogs.map(function (item) {
            return h("div", { key: item.id, staticClass: "ca-log-line", class: item.level }, [
              item.ts ? h("span", { staticClass: "ca-log-ts" }, item.ts) : null,
              h("span", { staticClass: "ca-log-msg" }, item.msg)
            ]);
          })
        : [h("div", { staticClass: "ca-log-empty" }, "暂无运行日志，自动巡检或手动操作后将显示在这里")];

      var logCard = h("section", { staticClass: "ca-card" }, [
        h("div", { staticClass: "ca-card-header" }, [
          h("div", { staticClass: "ca-card-title-wrap" }, [
            h("h3", { staticClass: "ca-card-title" }, "运行日志"),
            h("span", { staticClass: "ca-pill neutral" }, self.parsedLogs.length + " 条")
          ]),
          h("div", { staticClass: "ca-card-actions" }, [
            h("label", { staticClass: "ca-auto-refresh" }, [
              h("input", {
                attrs: { type: "checkbox" },
                domProps: { checked: self.autoRefresh },
                on: { change: function (e) { self.toggleAutoRefresh(e.target.checked); } }
              }),
              h("span", "自动刷新 (15s)")
            ]),
            h("button", {
              staticClass: "ca-btn sm",
              attrs: { type: "button", disabled: !self.logs },
              on: { click: self.handleCopyLogs }
            }, "复制"),
            h("button", {
              staticClass: "ca-btn sm",
              attrs: { type: "button", disabled: self.refreshing },
              on: { click: function () { self.handleRefresh(false); } }
            }, "刷新"),
            h("button", {
              staticClass: "ca-btn sm",
              attrs: { type: "button", disabled: !self.logs },
              on: { click: self.handleClearLog }
            }, "清空")
          ])
        ]),
        h("div", { staticClass: "ca-card-body" }, [
          h("div", { ref: "logBox", staticClass: "ca-log-wrap" }, logContent)
        ])
      ]);

      /* Custom Logout Confirmation Modal */
      var logoutModal = self.showLogoutModal ? h("div", {
        staticClass: "ca-modal-mask",
        on: {
          click: function (e) {
            if (e.target === e.currentTarget && !self.loggingOut) {
              self.showLogoutModal = false;
            }
          }
        }
      }, [
        h("div", { staticClass: "ca-modal", attrs: { role: "dialog", "aria-modal": "true" } }, [
          h("div", { staticClass: "ca-modal-head" }, "确认登出校园网？"),
          h("div", { staticClass: "ca-modal-body" }, [
            h("div", "路由器将主动向校园网发送注销请求，断开当前校园网认证会话。"),
            h("label", { staticClass: "ca-modal-check" }, [
              h("input", {
                attrs: { type: "checkbox" },
                domProps: { checked: self.logoutDisableAuto },
                on: { change: function (e) { self.logoutDisableAuto = e.target.checked; } }
              }),
              h("span", "同时关闭「启用自动登录」开关（推荐，避免 1 分钟后后台定时任务重新连上）")
            ])
          ]),
          h("div", { staticClass: "ca-modal-foot" }, [
            h("button", {
              staticClass: "ca-btn",
              attrs: { type: "button", disabled: self.loggingOut },
              on: { click: function () { self.showLogoutModal = false; } }
            }, "取消"),
            h("button", {
              staticClass: "ca-btn danger",
              attrs: { type: "button", disabled: self.loggingOut },
              on: { click: self.confirmLogout }
            }, self.loggingOut ? "正在登出..." : "确认登出")
          ])
        ])
      ]) : null;

      return h("div", { staticClass: "ca-page" }, [
        h("gl-title", { attrs: { title: "校园网自动登录" } }),
        overviewCard,
        configCard,
        logCard,
        logoutModal
      ]);
    }
  };
})();
