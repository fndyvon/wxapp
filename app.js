var util = require("we7/resource/js/util.js");

App({
    onLaunch: function(n) {},
    onShow: function(n) {},
    onHide: function() {},
    onError: function(n) {
        console.log(n);
    },
    util: util,
    userInfo: {
        sessionid: null
    },
    globalData: {
        userInfo: null,
        first: "扫码挪车小程序",
        second: "号码保护，隐私有保障",
        third: "智能挪车提供安全服务"
    },
    siteInfo: require("siteinfo.js")
});