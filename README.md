# 📰 EnglishDaily - Shadowing Machine

> **专注于Shadowing技术的新闻英语学习平台**  
> A news-based English learning platform with shadowing technique support

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black)
![React](https://img.shields.io/badge/React-19.2.3-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

---

## 🎯 项目定位

**EnglishDaily** 是唯一专注于 **Shadowing + 新闻内容** 的语言学习工具：
- ✅ **跟读练习**：专为shadowing技术设计的学习界面
- ✅ **真实新闻**：基于BBC、VOA等真实新闻视频内容
- ✅ **零成本运行**：无需API订阅，完全免费
- ✅ **Web优先**：任何设备浏览器即可使用

---

## ✨ 核心功能

### 🎬 视频学习模块
- **YouTube视频集成**：播放真实新闻视频
- **双字幕显示**：英文原文 + 中文翻译可切换
- **逐句播放**：点击任意句子跳转播放
- **单词级交互**：点击单词即时查看释义

### 📚 词汇学习系统
- **Core Vocabulary**：提取视频核心词汇（含发音、词性、释义）
- **词汇分级标记**：核心词、搭配词、普通词可视化
- **词汇卡片**：支持收藏和发音功能

### 🗣️ Shadowing模式
- **跟读练习**：专属shadowing练习界面
- **实时字幕同步**：边听边看边跟读
- **进度追踪**：记录学习进度和统计数据

---

## 🆚 竞品对比分析

### 发现的高星GitHub项目

| 项目 | Stars | 平台 | 核心功能 | 局限性 |
|------|-------|------|----------|--------|
| **[LLPlayer](https://github.com/umlx5h/LLPlayer)** | 3,226⭐ | Windows桌面 | AI字幕生成、实时翻译、双字幕、OCR | ❌ 仅Windows<br>❌ 无词汇管理<br>❌ 无Shadowing |
| **[wordpecker-app](https://github.com/baturyilmaz/wordpecker-app)** | 1,944⭐ | Web | Vision Garden、Voice Chat、多语言学习 | ❌ 无视频播放<br>❌ 无Shadowing<br>❌ 依赖OpenAI |
| **[jidoujisho](https://github.com/arianneorpilla/jidoujisho)** | 1,599⭐ | Android移动 | 全媒体支持、AnkiDroid导出、Yomichan词典 | ❌ 仅Android<br>❌ 主要日语<br>❌ 无Shadowing |
| **EnglishDaily** | - | Web跨平台 | Shadowing专属、新闻视频、词汇同步、双字幕 | ✅ 完全免费<br>✅ 任何设备<br>✅ 真实新闻 |

### 差异化优势矩阵

| 功能特性 | EnglishDaily | LLPlayer | wordpecker | jidoujisho |
|---------|--------------|----------|------------|------------|
| **Shadowing模式** | ✅ 专门设计 | ❌ | ❌ | ❌ |
| **新闻内容集成** | ✅ BBC/VOA真实新闻 | 部分支持 | ❌ | ❌ |
| **跨平台Web** | ✅ 任何浏览器 | ❌ Windows only | ✅ | ❌ Android only |
| **双字幕切换** | ✅ 英文+中文 | ✅ | ❌ | ✅ |
| **词汇-视频同步** | ✅ Core Vocabulary | ❌ | ❌ | 部分 |
| **单词级点击** | ✅ 即时释义 | 部分 | ❌ | ✅ |
| **零成本运行** | ✅ 无API依赖 | ✅ | ❌ 需OpenAI | 部分 |
| **AI字幕生成** | 🔜 计划中 | ✅ Whisper | ❌ | ❌ |
| **Anki导出** | 🔜 计划中 | ❌ | ❌ | ✅ |
| **语音对话** | 🔜 计划中 | ❌ | ✅ OpenAI | ❌ |

---

## 🚀 快速开始

### 前置要求
- Node.js >= 18
- npm 或 yarn

### 安装步骤

```bash
# 克隆仓库
git clone https://github.com/jameshung2015/vita-englishDaily.git
cd vita-englishDaily

# 安装前端依赖
cd frontend
npm install

# 启动开发服务器
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 开始学习！

---

## 🏗️ 技术栈

- **框架**: Next.js 16.1.6 (App Router)
- **UI库**: React 19.2.3 + TypeScript 5
- **样式**: Tailwind CSS 4
- **图标**: Lucide React
- **架构**: 5层架构（UI → Components → Hooks → Services → Data）

### 项目结构

```
frontend/src/
├── app/                # Next.js App Router页面
├── components/         # React组件
│   └── learning/      # 学习相关组件（VideoPlayer, TextStream, VocabularyCard）
├── hooks/             # 自定义Hooks（useLearning, useVocabulary）
├── services/          # 业务逻辑服务
├── types/             # TypeScript类型定义
├── data/              # Mock数据
├── utils/             # 工具函数
└── config/            # 配置文件
```

---

## 📖 使用指南

### 基础学习流程

1. **观看视频**：点击播放按钮开始观看新闻视频
2. **阅读字幕**：双字幕模式帮助理解内容（可切换显示/隐藏中文）
3. **学习词汇**：右侧Core Vocabulary卡片展示视频核心词汇
4. **点击互动**：
   - 点击句子：跳转到对应时间戳播放
   - 点击单词：查看详细释义和发音
5. **Shadowing练习**：点击"Shadowing Mode"开始跟读训练

### 快捷功能

- **双字幕切换**：点击"显示中文"/"隐藏中文"按钮控制翻译显示
- **词汇收藏**：点击词汇卡片上的书签图标收藏单词
- **发音播放**：点击扬声器图标听单词发音

---

## 🗺️ 开发路线图

### ✅ 已完成功能
- [x] YouTube视频播放集成
- [x] 双字幕显示（英文+中文可切换）
- [x] 逐句时间轴导航
- [x] 单词级点击交互
- [x] Core Vocabulary词汇卡片系统
- [x] 词汇分级可视化（核心词/搭配/普通）
- [x] Shadowing模式界面
- [x] localStorage进度追踪
- [x] 响应式设计

### 🔜 计划中功能（优先级排序）

**短期（1-2周）**
- [ ] **Anki导出**：一键导出词汇到Anki（含截图+音频）
- [ ] **AI字幕生成**：Whisper.cpp集成，支持无字幕视频
- [ ] **进度统计页面**：学习天数、已学单词数、完成视频数

**中期（1个月）**
- [ ] **测验系统**：选择题/填空题/听力测试
- [ ] **词汇模板库**：预设新闻主题词汇列表
- [ ] **PWA支持**：离线使用和移动端优化

**长期（3个月）**
- [ ] **AI语音对话**：OpenAI Realtime API集成
- [ ] **社区功能**：分享词汇列表、学习打卡排行榜
- [ ] **媒体库系统**：用户上传视频+Jellyfin集成

---

## 🤝 贡献指南

欢迎任何形式的贡献！

1. Fork本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交Pull Request

### 开发建议
- 遵循现有代码风格（TypeScript + ESLint）
- 添加适当的注释和文档
- 确保所有测试通过（`npm run build`）

---

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。

---

## 🙏 致谢

- **灵感来源**：感谢 [LLPlayer](https://github.com/umlx5h/LLPlayer)、[wordpecker-app](https://github.com/baturyilmaz/wordpecker-app)、[jidoujisho](https://github.com/arianneorpilla/jidoujisho) 等优秀项目的启发
- **技术支持**：Next.js、React、Tailwind CSS社区
- **内容来源**：BBC Learning English、VOA等新闻机构

---

## 📧 联系方式

- **项目主页**: [https://github.com/jameshung2015/vita-englishDaily](https://github.com/jameshung2015/vita-englishDaily)
- **问题反馈**: [Issues](https://github.com/jameshung2015/vita-englishDaily/issues)

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给它一个Star！**

Made with ❤️ for English learners worldwide

</div>
