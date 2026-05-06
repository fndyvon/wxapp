var app = getApp();

Page({
    data: {
        codes: []
    },
    onLoad: function(n) {},
    onReady: function() {},
    getMyCode: function() {
        var t = this;
        app.util.request({
            url: "entry/wxapp/codes",
            success: function(n) {
                wx.hideLoading();
                var o = n.data;
                0 == o.errno && (t.setData({
                    codes: o.data
                }), console.log(t.data.codes));
            }
        });
    },
    onShow: function() {
        var n = this;
        this._auth(function() {
            wx.showLoading({
                title: "加载中",
                mask: !0
            }), n.getMyCode();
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