# Calyx - Elegant YouTube Subtitle Extractor

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6)

Calyx is a high-quality, minimalist web application for extracting subtitles from YouTube videos instantly. Built with modern web technologies, it features a beautiful glassmorphism UI, dual-language support (English/Chinese), and seamless interaction.

[中文文档](#chinese-documentation)

---

## ✨ Features

- **🎨 Modern UI**: Elegant glassmorphism design with dynamic animated backgrounds.
- **🌍 Internationalization**: Built-in support for English and Chinese (switchable).
- **⚡ Instant Extraction**: Powered by Supadata API for fast and reliable subtitle fetching.
- **📝 Dual Modes**: 
  - **Timestamp Mode**: View subtitles segment by segment with precise timing.
  - **Plain Text Mode**: Get raw text for easy reading and copying.
- **📋 One-Click Copy**: Easily copy the entire transcript to your clipboard.
- **📱 Responsive**: Fully optimized for desktop and mobile devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **API Integration**: [Axios](https://axios-http.com/)
- **Icons**: SVG Icons (Lucide style)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm/yarn
- A valid [Supadata API Key](https://supadata.ai/)

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/yourusername/calyx.git
    cd calyx
    ```

2.  **Install dependencies**

    ```bash
    pnpm install
    # or
    npm install
    ```

3.  **Configure Environment Variables**

    Create a `.env.local` file in the root directory and add your API key:

    ```env
    SUPADATA_API_KEY=your_supadata_api_key_here
    ```

4.  **Run Development Server**

    ```bash
    pnpm dev
    # or
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📖 Usage Guide

1.  **Paste URL**: Copy a YouTube video link and paste it into the input field.
2.  **Select Language (Optional)**: If you need a specific language (e.g., `zh-CN` for Chinese), enter the language code.
    *   *Tip*: For auto-generated subtitles, quality may vary. Specifying the language code can sometimes help retrieve manually uploaded captions if available.
3.  **Toggle Mode**: Switch "Plain Text Mode" on if you just want the text content without timestamps.
4.  **Extract**: Click the "Extract Subtitles" button.
5.  **Copy**: Use the copy button in the result card to copy the transcript.

## 📂 Project Structure

```plaintext
Calyx/
├── src/
│   ├── app/
│   │   ├── api/transcript/    # Backend API Route (Proxy to Supadata)
│   │   ├── globals.css        # Global styles & animations
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Main UI & Logic
├── public/                    # Static assets
├── .env.local                 # Environment variables (Git ignored)
├── next.config.mjs            # Next.js configuration
├── tailwind.config.ts         # Tailwind configuration
└── package.json               # Dependencies
```

---

<a id="chinese-documentation"></a>

## 🇨🇳 中文说明

Calyx 是一个优雅的 YouTube 字幕提取工具。

### 主要功能

- **现代 UI**: 采用毛玻璃（Glassmorphism）风格设计，配有动态渐变背景。
- **多语言支持**: 内置中英文切换功能。
- **快速提取**: 调用 Supadata API 快速获取字幕。
- **双模式展示**: 支持带时间戳的分段显示和纯文本显示。
- **一键复制**: 方便地复制提取结果。

### 快速开始

1.  克隆项目并安装依赖 (`pnpm install`)。
2.  在 `.env.local` 文件中配置 `SUPADATA_API_KEY`。
3.  运行 `pnpm dev` 启动项目。

### 提示

- 如果提取的中文自动字幕存在错别字，这是 YouTube 源数据的问题。尝试输入 `zh-CN` 作为语言代码，看是否有上传的人工字幕。

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
