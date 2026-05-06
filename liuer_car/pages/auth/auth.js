// auth.js - 最终修复版
// 与您的 auth.wxml 完全兼容
var app = getApp();

Page({
    /**
     * 页面的初始数据
     * 注：first, second, third 从 app.globalData 获取，用于显示标语
     */
    data: {
        isLoading: false,           // 控制按钮加载状态
        errorMsg: '',              // 错误提示信息
        first: '',                 // 第一条标语
        second: '',                // 第二条标语
        third: ''                  // 第三条标语
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function(options) {
        // 1. 从全局 app 获取并设置标语
        this.setData({
            first: app.globalData.first || "扫码挪车小程序",
            second: app.globalData.second || "号码保护，隐私有保障",
            third: app.globalData.third || "智能挪车提供安全服务"
        });
        
        // 2. 检查本地是否已有登录状态
        this.checkLoginStatus();
    },

    /**
     * 检查本地登录状态
     * 如果已登录，则直接跳转到首页，避免重复授权
     */
    checkLoginStatus: function() {
        const userInfo = wx.getStorageSync('userInfo');
        // 检查是否包含关键标识，避免旧版本无效数据
        if (userInfo && userInfo.sessionid && userInfo.openid) {
            console.log('检测到本地登录状态，正在跳转...', userInfo);
            // 延迟跳转，避免页面闪烁
            setTimeout(() => {
                wx.switchTab({
                    url: '/liuer_car/pages/index/index'
                });
            }, 500);
        }
    },

    /**
     * 【核心修复方法】授权按钮点击事件
     * 对应 WXML 中的 bindgetuserinfo="onAuth"
     * 参数 e 包含 getUserInfo 授权返回的用户信息（虽然当前主要用 code）
     */
    onAuth: function(e) {
        // 防止重复点击
        if (this.data.isLoading) {
            return;
        }

        console.log('开始授权登录流程');
        this.setData({
            isLoading: true,
            errorMsg: ''
        });

        // 1. 调用微信登录接口，获取临时凭证 code
        wx.login({
            success: (loginRes) => {
                if (loginRes.code) {
                    console.log('[1/3] 获取到微信 code:', loginRes.code);
                    // 2. 用 code 请求您的服务器登录接口
                    this.requestLogin(loginRes.code);
                } else {
                    console.error('获取 code 失败:', loginRes.errMsg);
                    this.showError('获取登录凭证失败');
                }
            },
            fail: (loginErr) => {
                console.error('调用 wx.login 失败:', loginErr);
                this.showError('微信登录服务异常');
            }
        });
    },

    /**
     * 请求服务器登录接口
     * 调用您之前已修复的 /auth 接口
     * @param {string} code - 微信登录返回的 code
     */
    requestLogin: function(code) {
        const that = this;
        const requestUrl = app.siteInfo.siteroot + 'index.php?i=4&c=entry&a=wxapp&do=auth&m=liuer_car';

        console.log('[2/3] 请求服务器登录接口:', requestUrl);

        wx.request({
            url: requestUrl,
            method: 'POST',
            header: {
                'content-type': 'application/x-www-form-urlencoded'
            },
            data: {
                code: code
            },
            success: (res) => {
                console.log('[3/3] 服务器响应:', res.data);

                if (res.data.errno === 0 && res.data.data) {
                    // 登录成功！
                    const serverData = res.data.data;
                    
                    // 构建标准用户信息对象
                    const userInfo = {
                        sessionid: serverData.session_key || serverData.sessionid, // 兼容不同字段名
                        openid: serverData.openid,
                        uid: serverData.uid || 0,
                        user_token: serverData.user_token || '',
                        isLogin: true,
                        loginTime: Date.now()
                    };

                    // 保存到本地存储
                    wx.setStorageSync('userInfo', userInfo);
                    console.log('用户信息已保存到本地:', userInfo);

                    // 更新到全局 App 实例（如果存在）
                    if (app.userInfo) {
                        app.userInfo = userInfo;
                        app.globalData.userInfo = userInfo;
                    }

                    // 显示成功提示
                    wx.showToast({
                        title: '登录成功',
                        icon: 'success',
                        duration: 1500,
                        success: () => {
                            // 延迟跳转，让用户看到成功提示
                            setTimeout(() => {
                                // 跳转到首页（或其他业务页，如购物车）
                                wx.switchTab({
                                    url: '/liuer_car/pages/index/index'
                                });
                                // 如果您的业务是跳转到购物车，使用下面这行：
                                // wx.redirectTo({
                                //     url: '/liuer_car/pages/index/index'
                                // });
                            }, 1500);
                        }
                    });

                } else {
                    // 服务器返回业务错误
                    const errorMsg = res.data.message || `登录失败 (错误码: ${res.data.errno})`;
                    console.error('服务器登录失败:', errorMsg);
                    that.showError(errorMsg);
                }
            },
            fail: (err) => {
                // 网络请求失败
                console.error('网络请求失败:', err);
                that.showError('网络连接失败，请检查网络设置');
            },
            complete: () => {
                // 无论成功失败，都解除加载状态
                that.setData({ isLoading: false });
            }
        });
    },

    /**
     * 处理表单提交（对应 WXML 中的 bindsubmit="sendFormid"）
     * 此方法用于收集 formId，用于后续的微信模板消息推送
     * 即使您暂时不用，也需保留以确保表单正常提交
     */
    sendFormid: function(e) {
        // 从事件对象中获取 formId
        const formId = e.detail.formId;
        if (formId) {
            console.log('收集到 formId (可用于模板消息):', formId);
            // 此处可以添加将 formId 发送到服务器保存的逻辑
            // wx.request({
            //     url: '您的服务器接口',
            //     data: { formId: formId }
            // });
        }
    },

    /**
     * 统一错误处理方法
     */
    showError: function(msg) {
        this.setData({ errorMsg: msg });
        wx.showToast({
            title: msg,
            icon: 'none',
            duration: 3000
        });
    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function() {
        // 页面再次显示时，可再次检查登录状态
        // this.checkLoginStatus();
    }
});