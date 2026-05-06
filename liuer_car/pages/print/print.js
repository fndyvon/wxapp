var _http = require("../../../utils/http.js"), app = getApp(), http = new _http.HTTP();

Page({
    data: {
        isclose: 1,
        chepai: [],
        mobile: "",
        code_id: "",
        banners: [],
        auth: 0,
        code: ""
    },
    onLoad: function(t) {},
    getTopAd: function() {
        var e = this;
        app.util.request({
            url: "entry/wxapp/nuoad",
            cachetime: 30,
            success: function(t) {
                wx.hideLoading();
                var o = t.data;
                0 == o.errno && e.setData({
                    banners: o.data
                });
            }
        });
    },
    getPhoneNumber: function(t) {
        var e = this;
        "getPhoneNumber:ok" == t.detail.errMsg ? app.util.request({
            url: "entry/wxapp/mobile",
            data: {
                iv: t.detail.iv,
                encryptedData: t.detail.encryptedData
            },
            method: "POST",
            success: function(t) {
                var o = t.data;
                console.log(o), 0 == o.errno && e.setData({
                    auth: 1,
                    mobile: o.data.mobile
                });
            }
        }) : app.util.message({
            title: "拒绝授权手机号",
            type: "error"
        }), console.log(t);
    },
    sendFormid: function(t) {
        var o = t.detail.formId;
        app.util.request({
            url: "entry/wxapp/formid",
            showLoading: !1,
            data: {
                formId: o
            },
            method: "post",
            success: function(t) {
                var o = t.data;
                console.log(o);
            }
        });
    },
    onReady: function() {},
    onClose: function(t) {
        this.data.isclose = !1, console.log(t.target), console.log(t.target);
    },
    onChepai: function(t) {
        var o = t.detail.chepai;
        this.setData({
            chepai: o
        });
    },
    onMobile: function(t) {
        var o = t.detail.mobile, e = t.detail.code;
        this.setData({
            mobile: o,
            code: e
        });
    },
    onPrint: function(t) {
        var o = this.data.chepai.filter(function(t) {
            return t;
        });
        return o.length < 7 ? (wx.showToast({
            title: "选择车牌号",
            icon: "none"
        }), !1) : "" == this.data.mobile ? (wx.showToast({
            title: "手机号不能为空",
            icon: "none"
        }), !1) : /^1[345789][0-9]\d{8}/.test(this.data.mobile) ? this.data.auth || "" != this.data.code ? (wx.showLoading({
            title: "生成中"
        }), void app.util.request({
            url: "entry/wxapp/print",
            data: {
                auth: this.data.auth,
                chepaihao: o.join(""),
                mobile: this.data.mobile,
                code: this.data.code
            },
            showLoading: !1,
            method: "post",
            success: function(t) {
                var o = t.data;
                console.log(o), wx.showToast({
                    title: "生成成功",
                    icon: "success"
                }), setTimeout(function() {
                    wx.redirectTo({
                        url: "../qr/qr"
                    });
                }, 1500);
            }
        })) : (wx.showToast({
            title: "验证码不能为空",
            icon: "none"
        }), !1) : (wx.showToast({
            title: "手机号格式不正确",
            icon: "none"
        }), !1);
    },
    changeTabs: function(t) {
        0 == t.detail.currentIndex ? this.setData({
            auth: 0,
            mobile: "",
            code: ""
        }) : (console.log("hahah"), this.setData({
            mobile: ""
        }), console.log(this.mobile));
    },
    onShow: function() {
        var t = this;
        this._auth(function() {
            wx.showLoading({
                title: "加载中",
                mask: !0
            }), t.getTopAd();
        });
    },
    _auth: function(t) {
        wx.getStorageSync("userInfo").sessionid ? "function" == typeof t && t() : wx.navigateTo({
            url: "../auth/auth"
        });
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});