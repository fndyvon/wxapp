Component({
    externalClasses: [ "l-class", "l-symbol-class", "l-count-class" ],
    properties: {
        count: {
            type: Number,
            value: 1
        },
        max: {
            type: Number,
            value: 10
        },
        min: {
            type: Number,
            value: 1
        },
        step: {
            type: Number,
            value: 1
        },
        disabled: Boolean
    },
    data: {},
    methods: {
        doNothing: function() {},
        reduceTap: function() {
            this.data.count - this.properties.step <= this.properties.min ? this.data.count = this.properties.min : this.data.count -= this.properties.step, 
            this.setData({
                count: this.data.count
            });
            var t = {
                count: this.data.count,
                type: "reduce"
            };
            this.triggerEvent("lintap", t);
        },
        addTap: function() {
            this.data.count + this.properties.step >= this.properties.max ? this.data.count = this.properties.max : this.data.count += this.properties.step, 
            this.setData({
                count: this.data.count
            });
            var t = {
                count: this.data.count,
                type: "add"
            };
            this.triggerEvent("lintap", t);
        }
    }
});