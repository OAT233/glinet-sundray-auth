(function () {
  var STYLE_ID = "gl-campusauth-style";

  function injectStyle() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      ".campusauth-wrapper { padding-bottom: 24px; }",
      ".campusauth-card { margin-bottom: 18px; }",
      ".campusauth-body { padding: 20px 24px; background: var(--background-card, #fff); color: var(--text-regular, #333); }",
      ".campusauth-status-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; border-radius: 6px; background: var(--background-title, #f7f8fa); margin-bottom: 20px; }",
      ".campusauth-status-left { display: flex; align-items: center; gap: 10px; }",
      ".campusauth-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; background: var(--text-hint, #bbb); }",
      ".campusauth-dot.online { background: var(--success, #22c55e); box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.16); }",
      ".campusauth-dot.portal { background: var(--warning, #f59e0b); box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.18); }",
      ".campusauth-dot.error { background: var(--error, #ef4444); box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.16); }",
      ".campusauth-status-title { font-weight: 600; font-size: 14px; color: var(--text-title, #222); }",
      ".campusauth-status-sub { font-size: 12px; color: var(--text-weak, #777); margin-top: 2px; word-break: break-all; }",
      ".campusauth-form { list-style: none; margin: 0; padding: 0; }",
      ".campusauth-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px solid rgba(128, 128, 128, 0.12); }",
      ".campusauth-row:last-child { border-bottom: none; }",
      ".campusauth-label { width: 160px; flex-shrink: 0; font-size: 14px; color: var(--text-weak, #666); }",
      ".campusauth-control { flex: 1; max-width: 420px; display: flex; align-items: center; justify-content: flex-end; gap: 8px; }",
      ".campusauth-input-wrap { position: relative; width: 100%; display: flex; align-items: center; }",
      ".campusauth-input { width: 100%; height: 38px; padding: 0 12px; border-radius: 5px; border: 1px solid rgba(128, 128, 128, 0.28); background: var(--background-card, #fff); color: var(--text-regular, #222); font-size: 14px; outline: none; box-sizing: border-box; transition: border-color 0.2s; }",
      ".campusauth-input:focus { border-color: var(--primary, #2563eb); }",
      ".campusauth-input.has-toggle { padding-right: 42px; }",
      ".campusauth-eye { position: absolute; right: 8px; background: transparent; border: none; color: var(--text-weak, #777); cursor: pointer; padding: 4px 6px; font-size: 13px; border-radius: 4px; }",
      ".campusauth-eye:hover { color: var(--primary, #2563eb); }",
      ".campusauth-adv-toggle { margin-top: 12px; background: none; border: none; padding: 4px 0; color: var(--primary, #2563eb); cursor: pointer; font-size: 13px; display: inline-flex; align-items: center; gap: 6px; }",
      ".campusauth-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 22px; }",
      ".campusauth-danger-btn { height: 36px; padding: 0 16px; border-radius: 5px; border: 1px solid var(--error, #ef4444); background: transparent; color: var(--error, #ef4444); font-size: 14px; cursor: pointer; transition: background 0.2s, color 0.2s, opacity 0.2s; }",
      ".campusauth-danger-btn:hover:not(:disabled) { background: var(--error, #ef4444); color: #fff; }",
      ".campusauth-danger-btn:disabled { opacity: 0.5; cursor: not-allowed; }",
      ".campusauth-banner { margin-top: 16px; padding: 10px 14px; border-radius: 5px; font-size: 13px; line-height: 1.5; white-space: pre-wrap; word-break: break-all; }",
      ".campusauth-banner.success { background: var(--success-background, rgba(34, 197, 94, 0.12)); color: var(--success, #16a34a); }",
      ".campusauth-banner.error { background: var(--error-background, rgba(239, 68, 68, 0.12)); color: var(--error, #dc2626); }",
      ".campusauth-banner.info { background: var(--info-background, rgba(37, 99, 235, 0.1)); color: var(--primary, #2563eb); }",
      ".campusauth-log-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }",
      ".campusauth-log-title { font-size: 15px; font-weight: 600; color: var(--text-title, #222); }",
      ".campusauth-log-btns { display: flex; gap: 8px; }",
      ".campusauth-log-box { margin: 0; padding: 14px 16px; border-radius: 6px; background: var(--background-collapse, #f3f4f6); color: var(--text-regular, #333); font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; line-height: 1.6; max-height: 280px; overflow-y: auto; white-space: pre-wrap; word-break: break-all; }",
      "@media screen and (max-width: 680px) {",
      "  .campusauth-body { padding: 16px; }",
      "  .campusauth-row { flex-direction: column; align-items: stretch; gap: 8px; }",
      "  .campusauth-label { width: auto; }",
      "  .campusauth-control { max-width: none; justify-content: flex-start; }",
      "}"
    ].join("\n");
    document.head.appendChild(style);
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
        form: {
          enabled: true,
          username: "",
          password: "",
          check_url: "http://www.msftconnecttest.com/connecttest.txt",
          expected_body: "Microsoft Connect Test",
          timeout: 8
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
    created: function () {
      injectStyle();
      this.fetchData();
    },
    methods: {
      notify: function (type, text) {
        this.notice = { type: type, text: text };
        if (this.$message && typeof this.$message[type] === "function") {
          this.$message[type](text);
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
      fetchData: function () {
        var self = this;
        self.loading = true;
        self.apiRequest("GET").then(function (data) {
          if (data.config) {
            self.form = Object.assign({}, self.form, data.config);
          }
          if (data.status) self.status = data.status;
          self.logs = data.logs || "";
          self.scrollLogToBottom();
        }).catch(function (err) {
          self.notify("error", err.message || "加载配置失败");
        }).finally(function () {
          self.loading = false;
        });
      },
      handleRefresh: function () {
        var self = this;
        self.refreshing = true;
        self.apiRequest("POST", { action: "status" }).then(function (data) {
          if (data.status) self.status = data.status;
          self.logs = data.logs || "";
          self.scrollLogToBottom();
        }).catch(function (err) {
          self.notify("error", err.message || "刷新状态失败");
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
          if (!data.ok) {
            throw new Error(data.error || "保存失败");
          }
          if (data.config) self.form = Object.assign({}, self.form, data.config);
          if (data.status) self.status = data.status;
          self.logs = data.logs || "";
          var msg = data.output ? ("配置已保存\n" + data.output) : "配置已保存并生效";
          self.notify("success", msg);
          self.scrollLogToBottom();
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
          if (data.status) self.status = data.status;
          self.logs = data.logs || "";
          if (data.ok) {
            self.notify("success", data.output || "当前网络已正常联网");
          } else {
            self.notify("error", data.output || data.error || "认证未通过，请查看日志");
          }
          self.scrollLogToBottom();
        }).catch(function (err) {
          self.notify("error", err.message || "触发登录失败");
        }).finally(function () {
          self.testing = false;
        });
      },
      handleLogout: function () {
        var self = this;
        if (typeof window !== "undefined" && !window.confirm("确定要登出校园网吗？\n登出时会自动关闭「启用自动登录」开关，避免 1 分钟后自动重新连接。")) {
          return;
        }
        self.loggingOut = true;
        self.notice = null;
        self.apiRequest("POST", { action: "logout", disable_auto: true }).then(function (data) {
          if (data.config) self.form = Object.assign({}, self.form, data.config);
          if (data.status) self.status = data.status;
          self.logs = data.logs || "";
          if (data.ok) {
            self.notify("info", (data.output || "校园网已登出") + "\n（已同时暂停自动登录，如需恢复请重新打开上方开关并保存）");
          } else {
            self.notify("error", data.output || data.error || "登出失败，请查看日志");
          }
          self.scrollLogToBottom();
        }).catch(function (err) {
          self.notify("error", err.message || "登出请求失败");
        }).finally(function () {
          self.loggingOut = false;
        });
      },
      handleClearLog: function () {
        var self = this;
        self.apiRequest("POST", { action: "clear_log" }).then(function (data) {
          if (data.ok) {
            self.logs = "";
            self.notify("info", "日志已清空");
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

      var statusBar = h("div", { staticClass: "campusauth-status-bar" }, [
        h("div", { staticClass: "campusauth-status-left" }, [
          h("span", { staticClass: "campusauth-dot", class: self.status.state }),
          h("div", [
            h("div", { staticClass: "campusauth-status-title" }, "当前网络状态：" + (self.status.label || "检测中")),
            h("div", { staticClass: "campusauth-status-sub" }, self.status.detail || "每 1 分钟自动检测一次，断网或重启后自动重新认证")
          ])
        ]),
        h("gl-button", {
          attrs: { size: "small", disabled: self.refreshing || self.loading },
          on: { click: self.handleRefresh }
        }, self.refreshing ? "刷新中..." : "刷新状态")
      ]);

      var formRows = [
        h("li", { staticClass: "campusauth-row" }, [
          h("label", { staticClass: "campusauth-label", attrs: { for: "ca-enabled" } }, "启用自动登录"),
          h("div", { staticClass: "campusauth-control" }, [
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
        h("li", { staticClass: "campusauth-row" }, [
          h("label", { staticClass: "campusauth-label", attrs: { for: "ca-username" } }, "校园网账号"),
          h("div", { staticClass: "campusauth-control" }, [
            h("div", { staticClass: "campusauth-input-wrap" }, [
              h("input", {
                staticClass: "campusauth-input",
                attrs: {
                  id: "ca-username",
                  type: "text",
                  autocomplete: "username",
                  placeholder: "请输入校园网账号 / 手机号"
                },
                domProps: { value: self.form.username },
                on: { input: function (e) { self.form.username = e.target.value; } }
              })
            ])
          ])
        ]),
        h("li", { staticClass: "campusauth-row" }, [
          h("label", { staticClass: "campusauth-label", attrs: { for: "ca-password" } }, "校园网密码"),
          h("div", { staticClass: "campusauth-control" }, [
            h("div", { staticClass: "campusauth-input-wrap" }, [
              h("input", {
                staticClass: "campusauth-input has-toggle",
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
                staticClass: "campusauth-eye",
                attrs: {
                  type: "button",
                  "aria-label": self.showPassword ? "隐藏密码" : "显示密码"
                },
                on: { click: function () { self.showPassword = !self.showPassword; } }
              }, self.showPassword ? "隐藏" : "显示")
            ])
          ])
        ])
      ];

      if (self.showAdvanced) {
        formRows.push(
          h("li", { staticClass: "campusauth-row" }, [
            h("label", { staticClass: "campusauth-label", attrs: { for: "ca-check-url" } }, "连通性检测地址"),
            h("div", { staticClass: "campusauth-control" }, [
              h("input", {
                staticClass: "campusauth-input",
                attrs: { id: "ca-check-url", type: "url", placeholder: "http://www.msftconnecttest.com/connecttest.txt" },
                domProps: { value: self.form.check_url },
                on: { input: function (e) { self.form.check_url = e.target.value; } }
              })
            ])
          ]),
          h("li", { staticClass: "campusauth-row" }, [
            h("label", { staticClass: "campusauth-label", attrs: { for: "ca-expected" } }, "预期正常响应文本"),
            h("div", { staticClass: "campusauth-control" }, [
              h("input", {
                staticClass: "campusauth-input",
                attrs: { id: "ca-expected", type: "text", placeholder: "Microsoft Connect Test" },
                domProps: { value: self.form.expected_body },
                on: { input: function (e) { self.form.expected_body = e.target.value; } }
              })
            ])
          ]),
          h("li", { staticClass: "campusauth-row" }, [
            h("label", { staticClass: "campusauth-label", attrs: { for: "ca-timeout" } }, "单次请求超时 (秒)"),
            h("div", { staticClass: "campusauth-control" }, [
              h("input", {
                staticClass: "campusauth-input",
                attrs: { id: "ca-timeout", type: "number", min: 3, max: 30 },
                domProps: { value: self.form.timeout },
                on: { input: function (e) { self.form.timeout = e.target.value; } }
              })
            ])
          ])
        );
      }

      var noticeEl = self.notice
        ? h("div", { staticClass: "campusauth-banner", class: self.notice.type }, self.notice.text)
        : null;

      var configCard = h("gl-card", { staticClass: "campusauth-card" }, [
        h("div", { staticClass: "campusauth-body" }, [
          statusBar,
          h("form", {
            on: {
              submit: function (e) {
                e.preventDefault();
                self.handleSave(false);
              }
            }
          }, [
            h("ul", { staticClass: "campusauth-form" }, formRows),
            h("button", {
              staticClass: "campusauth-adv-toggle",
              attrs: { type: "button" },
              on: { click: function () { self.showAdvanced = !self.showAdvanced; } }
            }, self.showAdvanced ? "收起高级设置 ▲" : "展开高级设置 ▼"),
            h("div", { staticClass: "campusauth-actions" }, [
              h("gl-button", {
                attrs: { type: "primary", disabled: busy },
                on: { click: function () { self.handleSave(false); } }
              }, self.saving ? "保存中..." : "保存配置"),
              h("gl-button", {
                attrs: { disabled: busy },
                on: { click: function () { self.handleSave(true); } }
              }, self.saving ? "处理中..." : "保存并立即检测登录"),
              h("gl-button", {
                attrs: { disabled: busy },
                on: { click: self.handleTestLogin }
              }, self.testing ? "执行中..." : "立即检测 / 登录"),
              h("button", {
                staticClass: "campusauth-danger-btn",
                attrs: { type: "button", disabled: busy },
                on: { click: self.handleLogout }
              }, self.loggingOut ? "正在登出..." : "登出校园网")
            ]),
            noticeEl
          ])
        ])
      ]);

      var logCard = h("gl-card", { staticClass: "campusauth-card" }, [
        h("div", { staticClass: "campusauth-body" }, [
          h("div", { staticClass: "campusauth-log-head" }, [
            h("div", { staticClass: "campusauth-log-title" }, "自动登录运行日志"),
            h("div", { staticClass: "campusauth-log-btns" }, [
              h("gl-button", {
                attrs: { size: "small", disabled: self.refreshing },
                on: { click: self.handleRefresh }
              }, "刷新日志"),
              h("gl-button", {
                attrs: { size: "small" },
                on: { click: self.handleClearLog }
              }, "清空日志")
            ])
          ]),
          h("pre", { ref: "logBox", staticClass: "campusauth-log-box" }, self.logs || "暂无日志记录")
        ])
      ]);

      return h("div", { staticClass: "campusauth-wrapper" }, [
        h("gl-title", { attrs: { title: "校园网自动登录" } }),
        configCard,
        logCard
      ]);
    }
  };
})();
