Component({
    properties: {
        close: {
            type: Boolean,
            value: !0
        }
    },
    data: {
        word: 0,
        province: 0,
        current: -1,
        chepai: []
    },
    methods: {
        onKeyboard: function(t) {
            console.log(t);
            var e = t.target.dataset.index;
            e && (console.log(e), this._changeScene(e));
        },
        _changeScene: function(t) {
            0 == t ? this.setData({
                province: 1,
                current: t,
                word: 0
            }) : this.setData({
                province: 0,
                current: t,
                word: 1
            });
        },
        onBack: function() {
            var t = this.data.current, e = this.data.chepai;
            e[t] = "", this.setData({
                chepai: e
            }), this._changeScene(t - 1);
        },
        onClose: function() {
            this.setData({
                province: 0,
                current: -1,
                word: 0
            });
        },
        onSelect: function(t) {
            var e = t.target.dataset.val;
            if (e) {
                var a = this.data.chepai, n = this.data.current;
                console.log(a, n), a[n] = e, 0 == n ? this.setData({
                    chepai: a,
                    province: 0,
                    current: 1,
                    word: 1
                }) : this.setData({
                    chepai: a,
                    current: parseInt(n) + 1
                }), this.triggerEvent("chepai", {
                    chepai: a
                }, {}), console.log(this.data.current), console.log(this.data.chepai);
            }
        }
    }
});