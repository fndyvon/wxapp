var _http = require("../../../utils/http.js"), app = getApp(), http = new _http.HTTP();

Page({
    data: {
        skn: "",
        chepai: "",
        banners: [],
        binding: 2,
        id: "",
        unique: "",
        formId: "",
        auth: 0
    },
    onLoad: function(t) {
        var a = this;
        wx.showLoading({
            title: "加载中",
            mask: !0
        }), console.log(t), console.log(t.q), this._init(t, function() {
            a._getCoach();
        });
    },
    _init: function(t, a) {
        if (t.hasOwnProperty("q")) {
            var n = decodeURIComponent(t.q);
            if (n) {
                var i = http.getUrlParam(n, "skn");
                console.log(i), this.data.skn = i, a();
            }
        }
    },
    _getCoach: function() {
        var n = this;
        app.util.request({
            url: "entry/wxapp/coachDetail",
            data: {
                skn: this.data.skn
            },
            success: function(t) {
                wx.hideLoading();
                var a = t.data;
                a.data.binding || wx.redirectTo({
                    url: "../bind/bind?code_id=" + a.data.code_id
                }), n.setData({
                    id: a.data.code_id,
                    unique: a.data.unique,
                    banners: a.data.banner,
                    binding: a.data.binding,
                    chepai: a.data.chepaihao
                });
            }
        });
    },
    onAuth: function(t) {
        var a = this;
        console.log(t.detail), wx.showLoading({
            title: "授权中",
            mask: !0
        }), app.util.getUserInfo(function(t) {
            app.globalData.userInfo = t.wxInfo, a.setData({
                auth: 1
            }), wx.hideLoading();
        });
    },
    onCart: function(t) {
        wx.switchTab({
            url: "../cart/cart"
        });
    },
    sendTpl: function(a) {
        var n = this;
        this._auth(function() {
            var t = a.detail.formId;
            n.setData({
                formId: t
            }), wx.showLoading({
                title: "消息通知中..."
            }), app.util.request({
                url: "entry/wxapp/hurry",
                data: {
                    unique: n.data.unique,
                    code_id: n.data.id,
                    type: 2,
                    formId: t
                },
                method: "post",
                success: function(t) {
                    wx.hideLoading();
                    var a = t.data;
                    console.log(a), a && 0 == a.errno && wx.showToast({
                        title: a.message,
                        icon: "success"
                    });
                },
                fail: function(t) {
                    wx.hideLoading(), app.util.message(t.data.message, "", "error");
                }
            });
        });
    },
    hurryMobile: function(t) {
        var a = this;
        this._auth(function() {
            wx.showLoading({
                title: "获取号码中..."
            }), app.util.request({
                url: "entry/wxapp/hurry",
                data: {
                    unique: a.data.unique,
                    code_id: a.data.id,
                    type: 1
                },
                method: "post",
                success: function(t) {
                    wx.hideLoading();
                    var a = t.data;
                    a.error || wx.makePhoneCall({
                        phoneNumber: a.data.xMobile
                    });
                },
                fail: function(t) {
                    wx.hideLoading(), app.util.message(t.data.message, "", "error");
                }
            });
        });
    },
    onReady: function() {},
    onShow: function() {},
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