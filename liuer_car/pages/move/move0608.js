var _http = require("../../../utils/http.js"), app = getApp(), http = new _http.HTTP();

Page({
    data: {
        chepai: "",
        banners: [],
        id: "",
        unique: "",
        formId: "",
        auth: 0
    },
    onLoad: function(t) {
        app.util.message("哈哈哈哈");
    },
    getBanenr: function() {},
    getInfo: function(t) {
        var n = this;
        app.util.request({
            url: "entry/wxapp/coach",
            data: {
                id: t
            },
            success: function(t) {
                var a = t.data;
                console.log(a), n.setData({
                    chepai: a.data.chepaihao,
                    banners: a.data.banner
                });
            }
        });
    },
    onCart: function(t) {
        wx.switchTab({
            url: "../cart/cart"
        });
    },
    sendTpl: function(t) {
        var a = t.detail.formId;
        this.setData({
            formId: a
        }), wx.showLoading({
            title: "消息通知中..."
        });
        app.util.request({
            url: "entry/wxapp/hurry",
            showLoading: !1,
            data: {
                unique: this.data.unique,
                code_id: this.data.id,
                type: 2,
                formId: a
            },
            method: "post",
            success: function(t) {
                var a = t.data;
                console.log(a), a && 0 == a.errno && wx.showToast({
                    title: a.message,
                    icon: "success"
                });
            }
        });
    },
    hurryMobile: function(t) {
        wx.showLoading({
            title: "获取号码中..."
        }), app.util.request({
            url: "entry/wxapp/hurry",
            showLoading: !1,
            data: {
                unique: this.data.unique,
                code_id: this.data.id,
                type: 1
            },
            method: "post",
            success: function(t) {
                var a = t.data;
                a.error || wx.makePhoneCall({
                    phoneNumber: a.data.xMobile
                });
            }
        });
    },
    onReady: function() {},
    onShow: function() {
        this._auth();
    },
    _auth: function() {
        var t = wx.getStorageSync("userInfo");
        if (console.log("userInfo", t), !t.sessionid) return getCurrentPages().pop(), void wx.navigateTo({
            url: "../auth/auth"
        });
        this.setData({
            auth: 1
        });
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});