// my.js
var _my = require("../../../models/my.js"), 
    app = getApp(), 
    model = new _my.myModel();

Page({
    data: {
        orders: 0,
        mas: 0,
        count: 0
    },
    
    onLoad: function(t) {},
    
    goOrder: function(t) {
        wx.navigateTo({
            url: "../../pages/order/order"
        });
    },
    
    goMa: function(t) {
        wx.navigateTo({
            url: "../../pages/ma/ma"
        });
    },
    
    getOrderCount: function() {
        var o = this;
        app.util.request({
            url: "entry/wxapp/my",
            success: function(t) {
                var a = t.data;
                // 处理数据，确保是数字
                var orderCount = 0;
                if (typeof a.data === 'number') {
                    orderCount = a.data;
                } else if (typeof a.data === 'object' && a.data !== null) {
                    // 从对象中提取数字
                    orderCount = a.data.count || a.data.total || a.data.num || 0;
                }
                o.setData({
                    orders: orderCount
                });
            }
        });
    },
    
    getMaCount: function() {
        var o = this;
        app.util.request({
            url: "entry/wxapp/ma",
            success: function(t) {
                var a = t.data;
                // 处理数据，确保是数字
                var maCount = 0;
                if (typeof a.data === 'number') {
                    maCount = a.data;
                } else if (typeof a.data === 'object' && a.data !== null) {
                    // 从对象中提取数字
                    maCount = a.data.count || a.data.total || a.data.num || 0;
                }
                o.setData({
                    mas: maCount
                });
            }
        });
    },
    
    onReady: function() {},
    
    sendFormid: function(t) {
        var o = this, a = t.detail.formId;
        app.util.request({
            url: "entry/wxapp/formid",
            showLoading: !1,
            data: {
                formId: a
            },
            method: "post",
            success: function(t) {
                var a = t.data;
                // 处理数据，确保是数字
                var tempCount = 0;
                if (typeof a.data === 'number') {
                    tempCount = a.data;
                } else if (typeof a.data === 'object' && a.data !== null) {
                    // 从对象中提取数字
                    tempCount = a.data.count || a.data.total || a.data.num || 0;
                }
                o.setData({
                    count: tempCount
                });
            }
        });
    },
    
    onShow: function() {
        var n = this;
        this._auth(function() {
            wx.showLoading({
                title: "加载中",
                mask: !0
            });
            var t = model.getOrderCount(), 
                a = model.getMaCount(), 
                o = model.getTempCount();
            
            Promise.all([t, a, o]).then(function(results) {
                wx.hideLoading();
                
                // 调试：查看数据结构
                console.log('订单数据:', results[0], '类型:', typeof results[0]);
                console.log('挪码数据:', results[1], '类型:', typeof results[1]);
                console.log('模板数据:', results[2], '类型:', typeof results[2]);
                
                // 提取并处理数据
                var orderResult = results[0] && results[0].data;
                var maResult = results[1] && results[1].data;
                var tempResult = results[2] && results[2].data;
                
                // 处理订单数据
                var orderCount = 0;
                if (typeof orderResult === 'number') {
                    orderCount = orderResult;
                } else if (typeof orderResult === 'object' && orderResult !== null) {
                    // 从对象中提取数字
                    orderCount = orderResult.count || orderResult.total || orderResult.num || 0;
                }
                
                // 处理挪码数据
                var maCount = 0;
                if (typeof maResult === 'number') {
                    maCount = maResult;
                } else if (typeof maResult === 'object' && maResult !== null) {
                    maCount = maResult.count || maResult.total || maResult.num || 0;
                }
                
                // 处理模板数据
                var tempCount = 0;
                if (typeof tempResult === 'number') {
                    tempCount = tempResult;
                } else if (typeof tempResult === 'object' && tempResult !== null) {
                    tempCount = tempResult.count || tempResult.total || tempResult.num || 0;
                }
                
                n.setData({
                    orders: orderCount,  // 设置为数字
                    mas: maCount,        // 设置为数字
                    count: tempCount     // 设置为数字
                });
                
            }).catch(function(error) {
                wx.hideLoading();
                console.error('数据加载失败:', error);
                wx.showToast({
                    title: '数据加载失败',
                    icon: 'none'
                });
                n.setData({
                    orders: 0,
                    mas: 0,
                    count: 0
                });
            });
        });
    },
    
    _auth: function(t) {
        wx.getStorageSync("userInfo").sessionid ? "function" == typeof t && t() : wx.navigateTo({
            url: "../auth/auth"
        });
    },
    
    // 添加在线客服处理方法
    handleContact: function(e) {
        console.log('客服消息回调:', e);
        // 可以在这里记录用户点击客服的时间等
        wx.showToast({
            title: '已联系客服',
            icon: 'success',
            duration: 1500
        });
    },
    
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});