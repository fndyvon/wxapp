var WxParse = require("../../../utils/wxParse/wxParse.js"), app = getApp();

Page({
    data: {
        articles: []
    },
    onLoad: function(t) {
        wx.showLoading({
            title: "加载中",
            mask: !0
        }), this.getHelp();
    },
    getHelp: function(t) {
        var n = this;
        app.util.request({
            url: "entry/wxapp/help",
            success: function(t) {
                wx.hideLoading();
                var a = t.data;
                console.log(a);
                var e = n;
                a.data.forEach(function(t, n) {
                    WxParse.wxParse("content" + n, "html", t.content, e), n == a.data.length - 1 && WxParse.wxParseTemArray("contentArray", "content", a.data.length, e);
                }), n.setData({
                    articles: a.data
                });
            }
        });
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});