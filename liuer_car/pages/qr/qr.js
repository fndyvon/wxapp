var app = getApp();

Page({
    data: {
        qrimg: ""
    },
    onLoad: function(n) {},
    onReady: function() {},
    onShow: function() {
        var o = this;
        this._auth(function() {
            wx.showLoading({
                title: "加载中",
                mask: !0
            }), app.util.request({
                url: "entry/wxapp/qrimg",
                data: {},
                method: "get",
                success: function(n) {
                    wx.hideLoading();
                    var t = n.data;
                    o.setData({
                        qrimg: t.data.qr
                    });
                }
            });
        });
    },
    _auth: function(n) {
        wx.getStorageSync("userInfo").sessionid ? "function" == typeof n && n() : wx.navigateTo({
            url: "../auth/auth"
        });
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});