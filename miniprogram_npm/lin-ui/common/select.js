function getCtx(e) {
    var t = getCurrentPages(), s = t[t.length - 1].selectComponent(e);
    return s || (console.error("无法找到对应的组件，请按文档说明使用组件"), null);
}

function selectToast(e) {
    var t = e.selector;
    getCtx(void 0 === t ? "#toast" : t).handleShow(e);
}

function selectMessage(e) {
    var t = e.selector;
    getCtx(void 0 === t ? "#message" : t).handleShow(e);
}

module.exports = {
    $Toast: selectToast,
    $Message: selectMessage
};