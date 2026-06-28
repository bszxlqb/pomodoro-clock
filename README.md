# 🍅 番茄时钟

一个简洁美观的番茄工作法桌面应用，使用 Electron + Vue 3 构建。

## ✨ 功能特性

- ⏰ **番茄计时器** - 25分钟工作 + 5分钟休息
- 🔔 **自定义提醒音乐** - 支持自定义 MP3 音乐
- 📊 **数据统计** - 今日完成、周趋势、历史记录
- 🔧 **个性化设置** - 可自定义工作/休息时长、音量等
- 📥 **系统托盘** - 最小化到托盘，不占用任务栏
- 💾 **数据持久化** - 设置和历史记录自动保存

## 🚀 快速开始

### 开发模式

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 构建打包

```bash
# 构建 Windows 安装包
npm run build
```

## 🛠️ 技术栈

- **Electron** - 跨平台桌面应用框架
- **Vue 3** - 渐进式 JavaScript 框架
- **Pinia** - Vue 状态管理
- **Vite** - 下一代前端构建工具
- **electron-builder** - 应用打包工具

## 📁 项目结构

```
├── electron/           # Electron 主进程代码
│   ├── main.js         # 主进程入口
│   ├── preload.js      # 预加载脚本
│   └── tray.js         # 系统托盘
├── src/                # Vue 前端代码
│   ├── components/     # Vue 组件
│   ├── store/          # Pinia 状态管理
│   ├── utils/          # 工具函数
│   ├── App.vue         # 根组件
│   └── main.js         # 前端入口
├── build/              # 应用图标资源
├── music/              # 自定义音乐目录
├── package.json        # 项目配置
└── vite.config.js      # Vite 配置
```

## 📝 许可证

MIT License

---

🍅 专注工作，高效休息！
