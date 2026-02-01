![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=flat-square&logo=npm)
# 🚀 MeetSync - Office Intelligent Agent

[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Vercel Status](https://vercel.com/button/?project-name=meetsync-project&variant=dark)](https://meetsync-project.vercel.app)
[![Tech Stack](https://img.shields.io/badge/Tech-VS_Code+Vercel+GitHub-lightgrey)](https://github.com/your-username/meetsync-project)

> **让每一次会议，都清晰可溯。**

EchoFlow 是一款基于 Web 的下一代智能办公助手，利用先进的语音识别与自然语言处理技术，彻底重构会议记录流程。我们致力于解决会议中“记录难、整理慢、跟进忘”的痛点，实现从**语音输入**到**结构化输出**的一站式自动化。

---

## 🚀 核心亮点

- **🎙️ 语音/手动双模录入**
  支持中英文实时语音转写，自动添加发言人标签；配合大尺寸编辑框，支持随时修正与实时云端缓存。
- **🤖 AI 智能结构化**
  一键将零散对话转化为标准会议纪要。自动识别【待办】、【重点】等关键词，智能提取任务并生成带时间戳的可编辑文本。
- **🔔 智能待办与提醒**
  通过正则匹配与语义分析自动收集待办事项。集成系统级提醒功能，确保关键任务准时触达。
- **🎨 多格式分享与管理**
  一键生成精美长图、Markdown 。支持全库搜索与多维筛选，让海量纪要秒级定位。

---

## ✨ 详细功能

### 1. 全能录入与实时保存
- **双模输入**：支持点击「语音输入」实时转文字，或直接在大文本框手动编辑。
- **智能标记**：语音识别结果自动拼接发言人标签（主持人/技术/产品等），区分对话角色。
- **防丢机制**：所有输入内容（主题、纪要）实时同步至本地数据库，意外退出也不丢失。

### 2. 智能结构化纪要
- **一键生成**：输入主题与内容，点击生成，自动拼接时间、参会人、核心内容、待办模块。
- **关键词高亮**：自动识别“截止”、“负责人”、“必须”等动作词，标红并包裹【】，突出核心信息。
- **待办提取**：智能识别“需要”、“完成”等句式，自动归类至「待办事项」模块。

### 3. 任务管理与提醒
- **待办提取**：支持 `#待办` 或 `【】` 语法高亮提取，自动生成任务清单。
- **时间提醒**：点击设置提醒，弹出系统时间选择器，存入数据库并通过后台服务（模拟 AlarmManager 逻辑）触发通知。

### 4. 内容管理与输出
- **高效搜索**：支持关键词实时过滤，支持按「高/中/低」优先级筛选会议记录。
- **一键分享**：点击「分享」，利用 Canvas 绘制长图，或导出为 Markdown/PDF 文件，方便存档与分发。

---

## 🛠️ 技术架构

本项目完全基于 **VS Code** 开发，利用 **GitHub** 进行版本控制与协作，并由 **Vercel** 提供极速部署与 Serverless 函数支持，实现零成本运维。

- **前端框架**：React.js (Next.js) - 构建响应式用户界面
- **语音引擎**：集成讯飞开放平台 SDK - 实现高精度中英文双语识别
- **部署平台**：Vercel - 自动化 CI/CD，Serverless Functions 处理后端逻辑
- **数据存储**：浏览器本地存储 (LocalStorage/IndexDB) + Vercel KV (模拟数据库)
- **核心工具**：Canvas (生成分享图), DatePicker/TimePicker (时间选择)

---

## 🚀 快速体验

我们已将应用部署在 Vercel，点击下方链接即可在线体验产品原型：

[**👉 点击此处访问在线演示 (Vercel 部署)**](https://meetsync-project.vercel.app)

*(注：受限于浏览器环境，部分原生功能如系统级通知已做 Web 适配或通过演示视频展示)*

---

## 📦 本地开发指南

