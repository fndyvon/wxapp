var app = getApp();
Page({
  data: { list: [] },
  onShow() { this.getList(); },
  getList() {
    let that = this;
    app.util.request({
      url: "entry/wxapp/order&do=list",
      success(res) {
        if (res.data.errno == 0) {
          that.setData({ list: res.data.data });
        }
      }
    });
  }
});