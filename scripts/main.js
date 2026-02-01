// scripts/main.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('应用已启动！');

    // 这里是你的核心逻辑
    // 比如：初始化录音功能、绑定按钮点击事件等

    // 示例：检查 Vercel 环境
    if (window.location.hostname.includes('vercel.app')) {
        console.log('正在 Vercel 生产环境运行');
    }
});