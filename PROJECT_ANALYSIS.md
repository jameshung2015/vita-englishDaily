# Vita English Daily - 项目分析与重构计划

## 一、现有功能分析

### 1. 核心学习模块
- **视频播放**（VideoPlayer）
  - YouTube视频嵌入播放
  - 响应式16:9宽高比
  
- **字幕文本流**（TextStream）
  - 完整的英文字幕显示
  - 词语分级系统：核心词(core) / 搭配词(collocation) / 普通词(normal)
  - 不同样式标记区分词级
  - 中文翻译显示
  - 点击句子激活
  
- **单词交互系统**（Word Interaction）
  - 点击单词显示详细信息
  - 支持音标、词性、中文含义
  - 快速查询面板（Quick Look）
  - 发音播放按钮（UI已有，功能需实现）

- **词汇卡片管理**（VocabularyCard）
  - 核心词汇展示
  - 收藏/取消收藏功能
  - 词汇计数器（显示学习词汇数量）
  - 音标和词性展示
  - 保存状态管理

- **跟读练习模式**（ShadowingMode）
  - 模式开启/关闭
  - 录音功能（UI实现）
  - 自动评分系统（mock评分75-94）
  - 详细反馈展示：
    - 发音错误标记
    - 重音提示
    - 正确部分展示
  - 重新练习功能

### 2. 界面设计特点
- 响应式设计（Mobile First）
- 左侧内容区（视频+字幕） - 右侧词汇面板
- 粘性头部导航
- 装饰性渐变背景
- 黑色玻璃态(Glass Morphism)效果
- 平滑动画过渡

### 3. 数据结构
- **VideoData**：视频信息、字幕、时间轴
- **SentenceData**：句子信息、词语列表、翻译
- **WordData**：单词、音标、词性、含义、级别
- **VocabularyData**：核心词汇、保存状态

### 4. 技术栈
- Next.js 16.1.6 + React 19.2.3
- TypeScript 5
- Tailwind CSS 4 + PostCSS
- Framer Motion 12.34.3（动画）
- Lucide React 575.0（图标）
- ESLint 9（代码检查）

---

## 二、重构目标与原则

### 重构目标：
1. **功能完整性保证** - 保留所有现有功能
2. **架构优化** - 分离关注点，提高代码可维护性
3. **可扩展性** - 为未来功能扩展预留接口
4. **性能优化** - 减少重渲染，优化加载
5. **类型安全** - 完善TypeScript类型
6. **测试友好** - 便于单元测试

### 重构原则：
- 保持原有UI/UX不变
- 逐步渐进式重构
- 功能不减少、不破坏
- 增加代码复用度
- 提高可读性和可维护性

---

## 三、重构计划

### 第一步：建立项目目录结构
```
src/
├── app/           # Next.js应用目录
│   ├── layout.tsx
│   └── page.tsx
├── components/    # UI组件
│   ├── common/    # 通用组件
│   ├── learning/  # 学习相关组件
│   └── index.ts
├── hooks/         # 自定义hooks
│   ├── useLearning.ts
│   ├── useVocabulary.ts
│   ├── useShadowing.ts
│   └── index.ts
├── services/      # 业务逻辑层
│   ├── vocabulary.service.ts
│   ├── shadowing.service.ts
│   ├── video.service.ts
│   └── localStorage.service.ts
├── types/         # TypeScript类型定义
│   ├── learning.ts
│   ├── vocabulary.ts
│   └── index.ts
├── utils/         # 工具函数
│   ├── format.ts
│   ├── validators.ts
│   └── constants.ts
├── data/          # 数据文件
│   ├── mock.ts
│   └── fixtures/
├── config/        # 配置文件
│   └── constants.ts
├── styles/        # 全局样式
│   └── globals.css
└── lib/           # 第三方库包装
    └── storage.ts
```

### 第二步：提取和完善类型定义

### 第三步：创建自定义Hooks
- `useLearning` - 管理学习模块状态
- `useVocabulary` - 词汇管理
- `useShadowing` - 跟读练习逻辑
- `useLocalStorage` - 本地存储

### 第四步：创建Service层
- `VocabularyService` - 词汇业务逻辑
- `ShadowingService` - 跟读评分逻辑
- `StorageService` - 数据持久化

### 第五步：重构组件结构
- 拆分大组件为小组件
- 提取可复用组件（Button, Card等）
- 优化Props接口
- 添加错误边界

### 第六步：优化主页逻辑
- 使用hooks管理状态
- 调用service处理业务
- 减少page.tsx的代码量

### 第七步：添加新功能支持
- 本地存储集成
- 进度追踪
- 用户统计

---

## 四、功能清单（确保无遗漏）

### 必保留功能：
- [x] 视频播放
- [x] 字幕显示
- [x] 词语分级标记
- [x] 单词点击交互
- [x] 词汇卡片显示
- [x] 词汇收藏功能
- [x] 跟读模式弹窗
- [x] 录音按钮交互
- [x] 评分反馈显示
- [x] 响应式布局
- [x] 动画效果

### 新增功能支持：
- [ ] 本地数据持久化
- [ ] 多视频管理
- [ ] 学习进度追踪
- [ ] 单词学习记录
- [ ] 跟读成绩记录

---

## 五、关键问题解决

1. **发音播放** - 需集成文本转语音API（Google SpeechAPI或其他）
2. **跟读录音** - 需集成Web Audio API
3. **评分算法** - 当前为mock，需实现真实评分
4. **数据存储** - 目前为mock，需连接后端API
5. **多用户支持** - 需实现用户认证和管理

---

## 六、重构时间表

1. 目录结构创建 - 1小时
2. 类型定义提取 - 1小时
3. Hooks开发 - 2小时
4. Service层开发 - 2小时
5. 组件重构 - 3小时
6. 功能测试 - 1小时

总计约10小时

