var app = getApp(), countdown = 60, settime = function t(e) {
    if (0 == countdown) return e.setData({
        is_show: !0
    }), void (countdown = 60);
    e.setData({
        is_show: !1,
        last_time: countdown
    }), countdown--, setTimeout(function() {
        t(e);
    }, 1e3);
};

Component({
    properties: {
        mobile: String,
        code: String
    },
    data: {
        last_time: "",
        is_show: !0
    },
    methods: {
        onGetCode: function(t) {
            var o = this;
            if (this._checkMobile(this.properties.mobile)) {
                var i = this;
                app.util.request({
                    url: "entry/wxapp/sendsms",
                    data: {
                        mobile: this.properties.mobile
                    },
                    method: "post",
                    success: function(t) {
                        var e = t.data;
                        console.log(e), wx.showToast({
                            title: e.message,
                            icon: "none"
                        }), o.setData({
                            is_show: !i.data.is_show
                        }), settime(i);
                    }
                });
            }
        },
        _checkMobile: function(t) {
            return "" == t ? (wx.showToast({
                title: "手机号不能为空",
                icon: "none"
            }), !1) : !!/^1[345789][0-9]\d{8}/.test(t) || (wx.showToast({
                title: "手机号格式不正确",
                icon: "none"
            }), !1);
        },
        onCheckMobile: function(t) {
            var e = t.detail.detail.value;
            this.setData({
                mobile: e
            }), this.triggerEvent("mobile", {
                mobile: this.properties.mobile,
                code: this.properties.code
            }, {});
        },
        onCheckCode: function(t) {
            var e = t.detail.detail.value;
            this.setData({
                code: e
            }), this.triggerEvent("mobile", {
                mobile: this.properties.mobile,
                code: this.properties.code
            }, {});
        }
    }
});