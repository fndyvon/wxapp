var app = getApp();

Page({
  data: { 
    mobile: "", 
    code: "", 
    car_no: "", 
    countdown: 0,
    sending: false,  // 防止重复发送
  },

  setMobile(e) { 
    this.setData({ mobile: e.detail.value }); 
  },
  
  setCode(e) { 
    this.setData({ code: e.detail.value }); 
  },
  
  setCarNo(e) { 
    this.setData({ car_no: e.detail.value }); 
  },

  getCode() {
    let that = this;
    
    // 防止重复点击
    if (this.data.sending || this.data.countdown > 0) {
      return;
    }
    
    // 手机号验证
    let mobile = this.data.mobile.trim();
    if (!mobile) {
      wx.showToast({ 
        title: "请输入手机号", 
        icon: "none" 
      });
      return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(mobile)) {
      wx.showToast({ 
        title: "手机号格式错误", 
        icon: "none" 
      });
      return;
    }
    
    // 显示加载
    wx.showLoading({
      title: '发送中...',
    });
    
    // 更新状态
    this.setData({ sending: true });
    
    // 修复接口路径
    app.util.request({
      url: "entry/wxapp/sms",
      data: { 
        do: "sendsms",  // 明确指定 do 参数
        mobile: mobile
      },
      method: "POST",
      success(res) {
        wx.hideLoading();
        that.setData({ sending: false });
        
        console.log("验证码接口返回:", res.data);
        
        if (res.data && res.data.errno == 0) {
          wx.showToast({ 
            title: "验证码发送成功", 
            icon: "success" 
          });
          
          // 开始倒计时
          that.startCountdown();
        } else {
          wx.showToast({ 
            title: res.data ? res.data.message : "发送失败", 
            icon: "none" 
          });
        }
      },
      fail(err) {
        wx.hideLoading();
        that.setData({ sending: false });
        
        console.error("验证码发送失败:", err);
        wx.showToast({ 
          title: "网络错误，请重试", 
          icon: "none" 
        });
      }
    });
  },

  // 修复倒计时方法
  startCountdown() {
    let that = this;
    let count = 60;
    
    that.setData({ 
      countdown: count 
    });
    
    // 使用局部变量
    let timer = setInterval(function() {
      count--;
      that.setData({ 
        countdown: count 
      });
      
      if (count <= 0) {
        clearInterval(timer);
        that.setData({ 
          countdown: 0 
        });
      }
    }, 1000);
  },

  bindCar() {
    let mobile = this.data.mobile.trim();
    let code = this.data.code.trim();
    let car_no = this.data.car_no.trim();
    
    // 验证输入
    if (!mobile) {
      wx.showToast({ 
        title: "请输入手机号", 
        icon: "none" 
      });
      return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(mobile)) {
      wx.showToast({ 
        title: "手机号格式错误", 
        icon: "none" 
      });
      return;
    }
    
    if (!code) {
      wx.showToast({ 
        title: "请输入验证码", 
        icon: "none" 
      });
      return;
    }
    
    if (!car_no) {
      wx.showToast({ 
        title: "请输入车牌号", 
        icon: "none" 
      });
      return;
    }
    
    // 显示加载
    wx.showLoading({
      title: '绑定中...',
    });
    
    app.util.request({
      url: "entry/wxapp/user",
      data: {
        do: "bindCar",  // 明确指定 do 参数
        mobile: mobile,
        code: code,
        car_no: car_no
      },
      method: "POST",
      success(res) {
        wx.hideLoading();
        
        console.log("绑定接口返回:", res.data);
        
        if (res.data && res.data.errno == 0) {
          wx.showToast({ 
            title: "绑定成功", 
            icon: "success" 
          });
          
          // 绑定成功后跳转页面
          setTimeout(() => {
            wx.navigateBack({
              delta: 1
            });
          }, 1500);
        } else {
          wx.showToast({ 
            title: res.data ? res.data.message : "绑定失败", 
            icon: "none" 
          });
        }
      },
      fail(err) {
        wx.hideLoading();
        console.error("绑定失败:", err);
        wx.showToast({ 
          title: "网络错误，请重试", 
          icon: "none" 
        });
      }
    });
  }
});