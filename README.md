# AI Discussion Arena 🤖💬

一个创新的多Agent辩论平台，让多个AI角色针对特定话题进行讨论和对抗，帮助用户从多角度思考问题，激发创意灵感。

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ 核心功能

### 🎭 多角色系统
- 创建多个不同性格和立场的AI角色
- 每个角色可设置不同的人设描述、立场倾向
- 支持不同角色使用不同的AI模型

### 🗣️ 多轮辩论
- 角色们进行多轮对话，相互回应和反驳
- 流式输出，实时展示讨论过程
- 支持自定义讨论轮数（1-5轮）

### 📊 智能总结
- 自动生成讨论总结
- 归纳各方观点和共识分歧
- 给出综合性结论建议

### 🔌 多模型支持
支持多种AI模型提供商：
- **OpenAI**: GPT-4o, GPT-4o Mini, GPT-4 Turbo, GPT-4, GPT-3.5 Turbo
- **阿里云千问**: 千问Max, 千问Plus, 千问Turbo, 千问Long, Qwen2.5-72B
- **DeepSeek**: DeepSeek Chat, DeepSeek Reasoner, DeepSeek Coder
- **Moonshot Kimi**: Kimi 8K, Kimi 32K, Kimi 128K

## 🚀 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn

### 安装步骤

```bash
# 克隆仓库
git clone https://github.com/1635338825-prog/multi-agent-debate.git

# 进入项目目录
cd multi-agent-debate

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开浏览器访问 http://localhost:3000

### 使用流程

1. **创建角色** - 进入"角色管理"页面，创建2-3个不同立场的角色
   - 设置角色名称和人设描述
   - 选择立场倾向（支持/反对/中立/自定义）
   - 选择AI模型提供商和具体模型
   - 输入对应平台的API Key

2. **开始讨论** - 进入"讨论"页面
   - 输入讨论话题
   - 选择参与的角色（至少2个）
   - 设置讨论轮数
   - 点击"开始讨论"

3. **查看结果** - 观察角色们的辩论过程
   - 实时流式显示每个角色的发言
   - 自动生成讨论总结

## 🏗️ 项目架构

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 首页
│   ├── layout.tsx         # 全局布局
│   ├── characters/        # 角色管理页面
│   ├── discussion/        # 讨论页面
│   └── api/chat/          # API代理路由（解决跨域）
├── components/
│   ├── ui/                # 基础UI组件
│   ├── CharacterCard.tsx  # 角色卡片
│   ├── CharacterForm.tsx  # 角色创建表单
│   ├── DiscussionBoard.tsx# 讨论面板
│   ├── MessageBubble.tsx  # 消息气泡
│   ├── Navigation.tsx     # 导航栏
│   └── ResultSummary.tsx  # 结果汇总
├── context/
│   └── AppContext.tsx     # 全局状态管理
├── lib/
│   ├── types.ts           # TypeScript类型定义
│   ├── openai.ts          # AI API调用封装
│   ├── prompt-builder.ts  # 提示词构建
│   └── utils.ts           # 工具函数
```

## 🔧 技术栈

| 技术 | 用途 |
|------|------|
| Next.js 16 | 全栈框架，App Router |
| React 18 | 前端UI组件 |
| TypeScript | 类型安全 |
| Tailwind CSS | 样式设计 |
| OpenAI SDK | AI模型调用（兼容多提供商） |
| LocalStorage | 数据本地持久化 |

## 💡 使用场景

### 学习与教育
- 多角度分析历史事件
- 讨论学术问题的不同观点
- 模拟法庭辩论场景

### 创意激发
- 产品设计方案的头脑风暴
- 营销策略的多角度评估
- 创作灵感的碰撞

### 决策辅助
- 分析商业决策的利弊
- 评估项目的可行性
- 探讨政策的影响

### 示例角色设定

**话题：企业招收实习生的标准**

| 角色 | 人设 | 立场 | 推荐模型 |
|------|------|------|----------|
| 求职学生小李 | 即将毕业的大学生，关注公平和权益 | 反对方 | 千问Turbo |
| 企业HR张经理 | 8年招聘经验，注重效率和成本 | 支持方 | DeepSeek Chat |
| 政府王处长 | 就业管理部门，关注政策和监管 | 中立方 | 千问Max |

## 🔐 安全说明

- API Key 仅存储在用户本地浏览器（LocalStorage）
- 不上传到任何服务器
- 通过本地API代理调用外部AI服务，避免浏览器跨域问题
- 支持随时删除角色和清除数据

## 📝 开发计划

- [ ] 支持更多AI模型提供商
- [ ] 添加讨论历史导出功能
- [ ] 支持角色模板一键导入
- [ ] 添加用户认证系统
- [ ] 支持多人协作讨论
- [ ] 移动端适配优化

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

```bash
# Fork本项目
# 创建你的特性分支
git checkout -b feature/AmazingFeature

# 提交你的修改
git commit -m 'Add some AmazingFeature'

# 推送到分支
git push origin feature/AmazingFeature

# 提交Pull Request
```

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- [Next.js](https://nextjs.org/) - 全栈框架
- [OpenAI](https://openai.com/) - GPT系列模型
- [阿里云千问](https://qwenlm.github.io/) - 中文理解能力出色
- [DeepSeek](https://deepseek.com/) - 推理能力强
- [Moonshot Kimi](https://moonshot.cn/) - 长文本处理优秀

---

**作者**: [1635338825-prog](https://github.com/1635338825-prog)

如果这个项目对你有帮助，请给一个 ⭐ Star 支持一下！