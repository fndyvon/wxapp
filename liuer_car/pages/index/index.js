var _index = require("../../../models/index.js"), WxParse = require("../../../utils/wxParse/wxParse.js"), app = getApp(), model = new _index.indexModel();

Page({
    data: {
        banners: [],
        menus: [],
        level: 4,
        diy_title: "",
        diy_content: "",
        sharetitle: "",
        sharedesc: "",
        shareimg: ""
    },
    onShareAppMessage: function() {
        return {
            title: this.data.sharetitle,
            desc: this.data.sharedesc,
            path: "/liuer_car/pages/index/index",
            imageUrl: this.data.shareimg
        };
    },
    onPrint: function(e) {
        wx.navigateTo({
            url: "../../pages/print/print"
        });
    },
    onLoad: function(e) {
        var t = this;
        wx.showLoading({
            title: "加载中",
            mask: !0
        });
        var a = model.getBanners(), n = model.getMenus(), i = model.getDiy(), s = model.getShare();
        Promise.all([ a, n, i, s ]).then(function(e) {
            wx.hideLoading();
            var a = e[2].data.diy_content;
            WxParse.wxParse("diy_content", "html", a, t, 5), t.setData({
                banners: e[0].data.split(","),
                menus: e[1].data,
                diy_title: e[2].data.diy_title,
                sharetitle: e[3].data.sharetitle,
                sharedesc: e[3].data.sharedesc,
                shareimg: e[3].data.shareimg
            });
        });
    },
    onGridTap: function(e) {
        console.log(e);
        var a = e.target.dataset.url;
        console.log(a), -1 !== a.indexOf("http") ? wx.navigateTo({
            url: "../../pages/detail/detail?url=" + a
        }) : wx.navigateToMiniProgram({
            appId: a,
            success: function(e) {
                console.log(e);
            },
            fail: function(e) {
                console.log(e);
            }
        });
    },
    onScan: function(e) {
        wx.scanCode({
            success: function(e) {
                console.log(e);
            }
        });
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {}
});