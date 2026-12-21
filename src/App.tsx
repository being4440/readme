import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Monitor,
  Moon,
  Smartphone,
  Sun,
} from 'lucide-react';
import rawReadme from '../README.md?raw';
import { ReadmePreview } from './components/ReadmePreview';
import { AUDIT_CHECKS, LINK_AUDIT_ROWS, SVG_ASSET_PAIRS } from './data/auditData';

type StudioTab = 'preview' | 'markdown' | 'assets' | 'audit';

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>('preview');
  const [githubTheme, setGithubTheme] = useState<'light' | 'dark'>('light');
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', githubTheme === 'dark');
  }, [githubTheme]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawReadme);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = rawReadme;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadReadme = () => {
    const blob = new Blob([rawReadme], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const navItems: { id: StudioTab; label: string }[] = [
    { id: 'preview', label: 'Preview' },
    { id: 'markdown', label: 'Markdown' },
    { id: 'assets', label: 'Assets' },
    { id: 'audit', label: 'Audit' },
  ];

  return (
    <div className="min-h-screen bg-[#fff7f0] dark:bg-[#17191d] text-[#302b29] dark:text-[#fff0e7] flex flex-col transition-colors duration-200">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-20 border-b border-[#ebd5c7] dark:border-[#39363a] bg-[#fff7f0]/95 dark:bg-[#17191d]/95 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('preview');
            }}
            className="font-display text-2xl font-semibold tracking-tight text-[#302b29] dark:text-[#fff0e7] whitespace-nowrap shrink-0"
          >
            Shruti Awasthi
          </a>

          <nav className="hidden sm:flex items-center gap-6 text-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  activeTab === item.id
                    ? 'border-[#f27a5b] dark:border-[#ff9678] text-[#302b29] dark:text-[#fff0e7] font-semibold'
                    : 'border-transparent text-[#655b55] dark:text-[#b9b0ac] hover:text-[#302b29] dark:hover:text-[#fff0e7]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#302b29] dark:bg-[#ff9678] text-[#fff7f0] dark:text-[#17191d] text-xs font-medium hover:bg-[#d96545] dark:hover:bg-[#e87555] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy README'}</span>
          </button>
        </div>

        {/* Mobile tab strip */}
        <div className="sm:hidden border-t border-[#ebd5c7]/70 dark:border-[#39363a] px-4 flex items-center gap-5 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`py-2.5 text-xs whitespace-nowrap shrink-0 border-b-2 ${
                activeTab === item.id
                  ? 'border-[#f27a5b] dark:border-[#ff9678] text-[#302b29] dark:text-[#fff0e7] font-semibold'
                  : 'border-transparent text-[#655b55] dark:text-[#b9b0ac]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main id="top" className="flex-1 max-w-[1200px] w-full mx-auto px-6 py-8 md:py-10">
        {/* Editorial intro + workspace controls */}
        <section className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-7 border-b border-[#ebd5c7] dark:border-[#39363a]">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs text-[#655b55] dark:text-[#b9b0ac] mb-2">
              Ember &amp; Orbit · GitHub profile README · @being4440
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-[#302b29] dark:text-[#fff0e7] leading-tight [text-wrap:balance]">
              Beyond the Expected.
            </h1>
            <p className="mt-2 text-sm text-[#655b55] dark:text-[#b9b0ac] leading-relaxed">
              Live preview, raw Markdown source, adaptive light/dark SVG plates and project cards, and verified audit report ready to commit to{' '}
              <a
                href="https://github.com/being4440/being4440"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#302b29] dark:text-[#fff0e7] underline decoration-[#f27a5b] dark:decoration-[#ff9678] underline-offset-4 hover:text-[#d96545] dark:hover:text-[#ff9678]"
              >
                being4440/being4440
              </a>
              .
            </p>
          </div>

          {/* Workspace toolbar controls (below top bar) */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center p-1 rounded-lg bg-[#fbe5d9] dark:bg-[#22252a] border border-[#ebd5c7] dark:border-[#39363a]">
              <button
                type="button"
                onClick={() => setGithubTheme('light')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  githubTheme === 'light'
                    ? 'bg-[#fff7f0] text-[#302b29] shadow-xs'
                    : 'text-[#655b55] dark:text-[#b9b0ac] hover:text-[#302b29] dark:hover:text-[#fff0e7]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => setGithubTheme('dark')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  githubTheme === 'dark'
                    ? 'bg-[#17191d] text-[#fff0e7] border border-[#39363a]'
                    : 'text-[#655b55] dark:text-[#b9b0ac] hover:text-[#302b29] dark:hover:text-[#fff0e7]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </button>
            </div>

            {activeTab === 'preview' && (
              <div className="inline-flex items-center p-1 rounded-lg bg-[#fbe5d9] dark:bg-[#22252a] border border-[#ebd5c7] dark:border-[#39363a]">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    viewport === 'desktop'
                      ? 'bg-[#fff7f0] dark:bg-[#17191d] text-[#302b29] dark:text-[#fff0e7] shadow-xs'
                      : 'text-[#655b55] dark:text-[#b9b0ac] hover:text-[#302b29] dark:hover:text-[#fff0e7]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    viewport === 'mobile'
                      ? 'bg-[#fff7f0] dark:bg-[#17191d] text-[#302b29] dark:text-[#fff0e7] shadow-xs'
                      : 'text-[#655b55] dark:text-[#b9b0ac] hover:text-[#302b29] dark:hover:text-[#fff0e7]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
              </div>
            )}

            {activeTab === 'markdown' && (
              <button
                type="button"
                onClick={handleDownloadReadme}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#ebd5c7] dark:border-[#39363a] bg-[#fbe5d9] dark:bg-[#22252a] text-[#302b29] dark:text-[#fff0e7] text-xs font-medium hover:border-[#f27a5b] dark:hover:border-[#ff9678] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download README.md</span>
              </button>
            )}
          </div>
        </section>

        {/* Tab views */}
        <section className="pt-8">
          {activeTab === 'preview' && (
            <ReadmePreview
              markdown={rawReadme}
              githubTheme={githubTheme}
              viewport={viewport}
            />
          )}

          {activeTab === 'markdown' && (
            <div className="rounded-xl border border-[#39363a] bg-[#17191d] text-[#fff0e7] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-[#39363a] bg-[#22252a] text-xs font-mono-tabular text-[#b9b0ac]">
                <span>README.md</span>
                <span>{rawReadme.split('\n').length} lines · {rawReadme.length} chars</span>
              </div>
              <pre className="p-5 text-xs md:text-[13px] leading-relaxed font-mono overflow-x-auto whitespace-pre">
                {rawReadme}
              </pre>
            </div>
          )}

          {activeTab === 'assets' && (
            <div className="space-y-8">
              <p className="text-sm text-[#655b55] dark:text-[#b9b0ac] max-w-2xl leading-relaxed">
                Thirteen adaptive Ember &amp; Orbit SVG pairs (26 files total) stored in{' '}
                <code className="font-mono text-xs bg-[#fbe5d9] dark:bg-[#22252a] text-[#302b29] dark:text-[#fff0e7] px-1.5 py-0.5 rounded">
                  assets/
                </code>
                . All backgrounds are transparent so every bold illustration sits straight on GitHub&apos;s native light or dark canvas via{' '}
                <code className="font-mono text-xs bg-[#fbe5d9] dark:bg-[#22252a] text-[#302b29] dark:text-[#fff0e7] px-1.5 py-0.5 rounded">
                  &lt;picture&gt;
                </code>{' '}
                media queries.
              </p>

              {SVG_ASSET_PAIRS.map((pair) => {
                const lightUrl = pair.lightPath.replace(/^\.\//, '/');
                const darkUrl = pair.darkPath.replace(/^\.\//, '/');
                return (
                  <div
                    key={pair.id}
                    className="pb-8 border-b border-[#ebd5c7] dark:border-[#39363a] last:border-b-0 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h2 className="font-display text-2xl font-semibold text-[#302b29] dark:text-[#fff0e7]">
                        {pair.label}
                      </h2>
                      <span className="font-mono-tabular text-xs text-[#655b55] dark:text-[#b9b0ac]">
                        {pair.dimensions} · SVG
                      </span>
                    </div>
                    <p className="text-sm text-[#655b55] dark:text-[#b9b0ac]">{pair.role}</p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                      <div className="rounded-xl border border-[#ebd5c7] bg-white p-4 flex flex-col gap-3">
                        <div className="flex items-center justify-between text-xs text-[#655b55] font-mono-tabular">
                          <span>Light · {pair.lightPath}</span>
                          <a
                            href={lightUrl}
                            download
                            className="inline-flex items-center gap-1 text-[#302b29] underline decoration-[#f27a5b] underline-offset-2 hover:text-[#d96545]"
                          >
                            <Download className="w-3 h-3" />
                            <span>Save</span>
                          </a>
                        </div>
                        <div className="flex-1 flex items-center">
                          <img src={lightUrl} alt={`${pair.label} light preview`} className="w-full h-auto block" />
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#39363a] bg-[#0d1117] p-4 flex flex-col gap-3">
                        <div className="flex items-center justify-between text-xs text-[#b9b0ac] font-mono-tabular">
                          <span>Dark · {pair.darkPath}</span>
                          <a
                            href={darkUrl}
                            download
                            className="inline-flex items-center gap-1 text-[#fff0e7] underline decoration-[#ff9678] underline-offset-2 hover:text-[#ff9678]"
                          >
                            <Download className="w-3 h-3" />
                            <span>Save</span>
                          </a>
                        </div>
                        <div className="flex-1 flex items-center">
                          <img src={darkUrl} alt={`${pair.label} dark preview`} className="w-full h-auto block" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-10">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#302b29] dark:text-[#fff0e7] mb-4">
                  01. Markdown, Content &amp; Mobile Audit
                </h2>
                <div className="divide-y divide-[#ebd5c7] dark:divide-[#39363a] border-y border-[#ebd5c7] dark:border-[#39363a]">
                  {AUDIT_CHECKS.map((check) => (
                    <div
                      key={check.item}
                      className="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                    >
                      <span className="md:col-span-2 font-mono-tabular text-xs text-[#655b55] dark:text-[#b9b0ac]">
                        {check.group}
                      </span>
                      <span className="md:col-span-3 text-sm font-semibold text-[#302b29] dark:text-[#fff0e7]">
                        {check.item}
                      </span>
                      <span
                        className={`md:col-span-1 font-mono-tabular text-xs font-medium ${
                          check.result === 'pass'
                            ? 'text-[#302b29] dark:text-[#fff0e7]'
                            : 'text-[#d96545] dark:text-[#ff9678]'
                        }`}
                      >
                        {check.result === 'pass' ? 'Pass' : 'Note'}
                      </span>
                      <p className="md:col-span-6 text-sm text-[#655b55] dark:text-[#b9b0ac] leading-relaxed">
                        {check.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-[#302b29] dark:text-[#fff0e7] mb-4">
                  02. Verified Link &amp; Asset Checks
                </h2>
                <div className="overflow-x-auto border-y border-[#ebd5c7] dark:border-[#39363a]">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#ebd5c7] dark:border-[#39363a] text-xs font-mono-tabular text-[#655b55] dark:text-[#b9b0ac]">
                        <th className="py-2.5 pr-4 font-medium">Resource</th>
                        <th className="py-2.5 pr-4 font-medium">Status</th>
                        <th className="py-2.5 pr-4 font-medium">URL</th>
                        <th className="py-2.5 font-medium">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ebd5c7]/70 dark:divide-[#39363a]">
                      {LINK_AUDIT_ROWS.map((row) => (
                        <tr key={row.url} className="align-top">
                          <td className="py-3 pr-4 font-medium whitespace-nowrap text-[#302b29] dark:text-[#fff0e7]">
                            {row.label}
                          </td>
                          <td className="py-3 pr-4 font-mono-tabular text-xs whitespace-nowrap text-[#655b55] dark:text-[#b9b0ac]">
                            {row.status}
                          </td>
                          <td className="py-3 pr-4 text-xs font-mono break-all">
                            <a
                              href={row.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#302b29] dark:text-[#fff0e7] underline decoration-[#f27a5b] dark:decoration-[#ff9678] underline-offset-2 hover:text-[#d96545] dark:hover:text-[#ff9678]"
                            >
                              <span>{row.url.replace(/^https?:\/\//, '')}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          </td>
                          <td className="py-3 text-xs text-[#655b55] dark:text-[#b9b0ac] leading-relaxed">
                            {row.notes}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="mt-auto border-t border-[#ebd5c7] dark:border-[#39363a] py-5">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#655b55] dark:text-[#b9b0ac]">
          <span>Shruti Awasthi · Engineer · Strategist · Explorer</span>
          <div className="flex items-center gap-4">
            <a href="https://shrutiawasthi.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-[#d96545] dark:hover:text-[#ff9678] underline-offset-2 hover:underline">Portfolio</a>
            <a href="https://github.com/being4440" target="_blank" rel="noopener noreferrer" className="hover:text-[#d96545] dark:hover:text-[#ff9678] underline-offset-2 hover:underline">GitHub</a>
            <a href="https://www.linkedin.com/in/shruti-awasthi-b6180835a/" target="_blank" rel="noopener noreferrer" className="hover:text-[#d96545] dark:hover:text-[#ff9678] underline-offset-2 hover:underline">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
