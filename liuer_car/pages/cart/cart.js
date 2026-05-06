var app = getApp();
Page({
  data: {
    is_chosed: 0,
    userName: "",
    telNumber: "",
    address: "",
    num: 1,
    good: { title: "智能挪车码", price: 9.9 },
    postage: 0,
    goodsAmountText: "9.90",
    totalAmountText: "9.90",
    amount: 9.9
  },

  onLoad() {
    this.calcPrice();
  },

  calcPrice() {
    let goodsPrice = this.data.good.price * this.data.num;
    let total = goodsPrice + this.data.postage;
    this.setData({
      goodsAmountText: goodsPrice.toFixed(2),
      totalAmountText: total.toFixed(2),
      amount: total
    });
  },

  onFetchAddress() {
    let that = this;
    wx.chooseAddress({
      success(res) {
        that.setData({
          is_chosed: 1,
          userName: res.userName,
          telNumber: res.telNumber,
          address: res.provinceName + res.cityName + res.countyName + res.detailInfo
        });
      }
    });
  },

  // ========= 稳定支付，不闪退 =========
  onOrder() {
    if (!this.data.is_chosed) {
      wx.showToast({ title: "请选择地址", icon: "none" });
      return;
    }

    wx.showLoading({ title: "创建订单..." });
    var that = this;

    app.util.request({
      url: "entry/wxapp/order&do=create",
      data: {
        total_fee: that.data.amount,
        username: that.data.userName,
        mobile: that.data.telNumber,
        address: that.data.address
      },
      success(res) {
        wx.hideLoading();
        if (res.data.errno != 0) {
          wx.showToast({ title: res.data.message, icon: "none" });
          return;
        }

        let pay = res.data.data.pay;
        wx.requestPayment({
          timeStamp: pay.timeStamp,
          nonceStr: pay.nonceStr,
          package: pay.package,
          signType: pay.signType,
          paySign: pay.paySign,
          success() {
            wx.showModal({
              title: "支付成功",
              showCancel: false,
              success() {
                wx.redirectTo({ url: "../order/order" });
              }
            });
          },
          fail() {
            wx.showToast({ title: "支付取消", icon: "none" });
          }
        });
      },
      fail() {
        wx.hideLoading();
        wx.showToast({ title: "创建订单失败", icon: "none" });
      }
    });
  }
});