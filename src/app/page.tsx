'use client';

import { useState } from 'react';
import axios from 'axios';
import ParticlesBackground from '@/components/ParticlesBackground';
import Logo from '@/components/Logo';

interface TranscriptSegment {
  text: string;
  start: number;
  duration: number;
  offset: number;
  lang: string;
}

interface TranscriptResponse {
  content: string | TranscriptSegment[];
  lang: string;
  availableLangs: string[];
}

type LangType = 'en' | 'zh';

const TEXT = {
  en: {
    subtitle: 'HYPER-SPEED YOUTUBE TRANSCRIPT EXTRACTION',
    urlLabel: 'VIDEO URL',
    urlPlaceholder: 'ENTER YOUTUBE LINK',
    langLabel: 'LANG (OPT)',
    langPlaceholder: 'EN, ZH',
    plainText: 'PLAIN TEXT',
    extractBtn: 'INITIATE EXTRACTION',
    extractingBtn: 'PROCESSING...',
    resultTitle: 'DATA OUTPUT',
    copyBtn: 'COPY DATA',
    copiedBtn: 'COPIED',
    segments: 'SEGMENTS',
    chars: 'CHARS',
    availableLangs: 'DETECTED LANGS:',
    errorPrefix: 'ERROR:',
    hint: 'SYSTEM TIP: USE "zh-CN" FOR OPTIMAL CHINESE CAPTIONS',
    footer: 'POWERED BY SUPADATA // NEXT.JS 14'
  },
  zh: {
    subtitle: '极速 YouTube 字幕提取终端',
    urlLabel: '视频链接',
    urlPlaceholder: '输入 YouTube 链接',
    langLabel: '语言 (可选)',
    langPlaceholder: '如: zh, en',
    plainText: '纯文本模式',
    extractBtn: '启动提取',
    extractingBtn: '处理中...',
    resultTitle: '数据输出',
    copyBtn: '复制数据',
    copiedBtn: '已复制',
    segments: '分段',
    chars: '字符',
    availableLangs: '检测语言:',
    errorPrefix: '错误:',
    hint: '系统提示: 输入 "zh-CN" 以获取最佳中文结果',
    footer: '核心驱动: SUPADATA // NEXT.JS 14'
  }
};

export default function Home() {
  const [uiLang, setUiLang] = useState<LangType>('zh');
  const [url, setUrl] = useState('');
  const [lang, setLang] = useState('');
  const [isText, setIsText] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TranscriptResponse | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const t = TEXT[uiLang];

  const handleExtract = async () => {
    if (!url) return;
    setLoading(true);
    setError('');
    setResult(null);
    setCopied(false);

    try {
      const response = await axios.get('/api/transcript', {
        params: {
          url,
          lang: lang || undefined,
          text: isText,
        },
      });
      setResult(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'EXTRACTION FAILED');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    let textToCopy = '';
    if (typeof result.content === 'string') {
      textToCopy = result.content;
    } else {
      textToCopy = result.content.map(s => s.text).join('\n');
    }
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (seconds: number) => {
    const date = new Date(0);
    date.setSeconds(seconds);
    return date.toISOString().substr(11, 8);
  };

  // Minimalist Icons
  const GlobeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  );

  const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
      <rect x="9" y="9" width="13" height="13" rx="0" ry="0"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
  );

  return (
    <main className="grok-bg min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden font-mono selection:bg-white selection:text-black">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 grid-bg pointer-events-none z-0"></div>
      <ParticlesBackground />
      
      {/* Top Bar */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={() => setUiLang(uiLang === 'en' ? 'zh' : 'en')}
          className="grok-btn-secondary flex items-center gap-2 backdrop-blur-sm"
        >
          <GlobeIcon />
          <span>{uiLang === 'en' ? 'EN' : 'ZH'}</span>
        </button>
      </div>

      <div className="relative w-full max-w-4xl z-10 flex flex-col items-center gap-12">
        
        {/* Hero Section */}
        <div className="text-center space-y-6 animate-fade-in flex flex-col items-center">
          <Logo />
          <p className="text-white/50 text-sm md:text-base tracking-[0.2em] uppercase">
            {t.subtitle}
          </p>
        </div>

        {/* Main Interface */}
        <div className="w-full max-w-2xl animate-fade-in delay-100">
          <div className="grok-card backdrop-blur-xl space-y-8 relative group">
            
            {/* Input Fields */}
            <div className="space-y-6">
              <div className="relative group/input">
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder={t.urlPlaceholder}
                  className="grok-input peer"
                />
                <label className="absolute right-4 top-4 text-xs text-white/40 uppercase tracking-widest pointer-events-none peer-focus:text-white/80 transition-colors font-semibold">
                  {t.urlLabel}
                </label>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover/input:w-full peer-focus:w-full"></div>
              </div>

              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 relative group/input">
                  <input
                    type="text"
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    placeholder={t.langPlaceholder}
                    className="grok-input peer"
                  />
                  <label className="absolute right-4 top-4 text-xs text-white/40 uppercase tracking-widest pointer-events-none peer-focus:text-white/80 transition-colors font-semibold">
                    {t.langLabel}
                  </label>
                  <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover/input:w-full peer-focus:w-full"></div>
                </div>

                <div className="flex items-center pt-2">
                  <label className="flex items-center gap-3 cursor-pointer group/check">
                    <div className={`w-5 h-5 border border-white/30 flex items-center justify-center transition-all ${isText ? 'bg-white border-white' : 'bg-transparent'}`}>
                      {isText && <div className="w-3 h-3 bg-black"></div>}
                    </div>
                    <input
                      type="checkbox"
                      checked={isText}
                      onChange={(e) => setIsText(e.target.checked)}
                      className="hidden"
                    />
                    <span className="text-xs uppercase tracking-widest text-white/50 group-hover/check:text-white transition-colors">
                      {t.plainText}
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-4 flex flex-col items-center gap-4">
              <button
                onClick={handleExtract}
                disabled={loading || !url}
                className={`grok-btn w-full md:w-auto ${loading ? 'opacity-50 cursor-wait' : ''}`}
              >
                {loading ? t.extractingBtn : t.extractBtn}
              </button>
              <p className="text-[10px] text-white/20 uppercase tracking-widest">
                {t.hint}
              </p>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="w-full max-w-2xl animate-fade-in">
            <div className="bg-red-500/10 border border-red-500/30 p-4 rounded text-red-400 font-mono text-sm flex items-center gap-2">
              <span className="font-bold">!!</span>
              {t.errorPrefix} {error}
            </div>
          </div>
        )}

        {/* Result Terminal */}
        {result && (
          <div className="w-full max-w-4xl animate-fade-in delay-200">
            <div className="border border-white/10 bg-black/80 rounded-lg overflow-hidden backdrop-blur-md shadow-2xl">
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                  </div>
                  <span className="text-xs text-white/40 font-mono uppercase tracking-widest">
                    {t.resultTitle} :: {result.lang} :: {Array.isArray(result.content) ? result.content.length : result.content.length} UNITS
                  </span>
                </div>
                <button
                  onClick={handleCopy}
                  className="text-xs flex items-center gap-2 text-white/40 hover:text-white transition-colors uppercase tracking-widest"
                >
                  <span className="hidden md:inline">{copied ? t.copiedBtn : t.copyBtn}</span>
                  <CopyIcon />
                </button>
              </div>

              {/* Terminal Content */}
              <div className="p-6 max-h-[60vh] overflow-y-auto grok-scrollbar font-mono text-sm leading-relaxed">
                {typeof result.content === 'string' ? (
                  <pre className="whitespace-pre-wrap text-white/80">
                    {result.content}
                  </pre>
                ) : (
                  <div className="space-y-2">
                    {result.content.map((segment, index) => (
                      <div key={index} className="flex gap-6 group hover:bg-white/5 p-2 -mx-2 rounded transition-colors">
                        <span className="text-white/30 shrink-0 select-none text-xs pt-1">
                          [{formatTime(segment.start)}]
                        </span>
                        <p className="text-white/80 group-hover:text-white transition-colors">
                          {segment.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Terminal Footer */}
              {result.availableLangs && result.availableLangs.length > 0 && (
                <div className="px-4 py-3 border-t border-white/10 bg-white/5 flex flex-wrap gap-2 items-center">
                  <span className="text-[10px] text-white/30 uppercase tracking-widest mr-2">
                    {t.availableLangs}
                  </span>
                  {result.availableLangs.map((l) => (
                    <span key={l} className="px-2 py-0.5 border border-white/10 rounded text-[10px] text-white/50 uppercase">
                      {l}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center py-8 opacity-30 hover:opacity-100 transition-opacity duration-500">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white">
            {t.footer}
          </p>
        </footer>
      </div>
    </main>
  );
}
