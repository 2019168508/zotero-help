<template>
  <main class="zh-home">
    <section class="zh-hero">
      <div>
        <div class="zh-eyebrow">zotero.help · 科研文献工具指南</div>
        <h1>安静、系统的 Zotero<br />使用经验与插件指南</h1>
        <p class="zh-hero-desc">
          围绕高校科研与论文写作的真实场景，系统整理 Zotero 基础与进阶用法、好用插件的实测介绍与配置教程，以及高频报错的排查方法——少走弯路，把精力留给阅读与研究。
        </p>
        <div class="zh-actions">
          <a class="zh-btn zh-btn-primary" href="/guide/">开始阅读使用指南</a>
          <a class="zh-btn zh-btn-secondary" href="/plugins/">浏览精选插件教程</a>
          <a class="zh-btn zh-btn-secondary" href="/faq/">常见报错排查</a>
        </div>
      </div>

      <aside class="zh-index-card" aria-label="站内内容导览">
        <div class="zh-index-head">
          <span>站内导览 · Index</span>
          <span class="zh-mono-tag">zotero.help</span>
        </div>
        <a class="zh-index-item" href="/guide/">
          <div>
            <strong>Zotero 使用经验</strong>
            <small>安装配置、文献归档、多端同步与写作引用</small>
          </div>
          <span class="zh-pill zh-pill-red">指南</span>
        </a>
        <a class="zh-index-item" href="/plugins/">
          <div>
            <strong>精选插件介绍与教程</strong>
            <small>中文元数据、PDF 阅读翻译、引文增强实测</small>
          </div>
          <span class="zh-pill zh-pill-sage">插件</span>
        </a>
        <a class="zh-index-item" href="/faq/">
          <div>
            <strong>常见问题与避坑排查</strong>
            <small>抓取失败、同步冲突、版本升级兼容修复</small>
          </div>
          <span class="zh-pill zh-pill-slate">排查</span>
        </a>
      </aside>
    </section>

    <section class="zh-section">
      <div class="zh-section-head">
        <h2>核心栏目</h2>
        <span>结构清晰的专题目录，便于按需检索与查阅</span>
      </div>

      <div class="zh-grid-3">
        <a class="zh-card" href="/guide/">
          <div>
            <div class="zh-card-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            </div>
            <h3>使用指南</h3>
            <p>从安装配置、目录与标签体系、WebDAV 同步到 Word / LaTeX 论文引用，完整梳理个人长期实践。</p>
          </div>
          <span class="zh-card-path">/guide/ →</span>
        </a>

        <a class="zh-card" href="/plugins/">
          <div>
            <div class="zh-card-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
            </div>
            <h3>插件介绍与教程</h3>
            <p>精选真正好用的 Zotero 插件，一插件一独立教程，标注适用说明、核心用途与避坑参数，拒绝堆砌凑数。</p>
          </div>
          <span class="zh-card-path">/plugins/ →</span>
        </a>

        <a class="zh-card" href="/faq/">
          <div>
            <div class="zh-card-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </div>
            <h3>常见报错与避坑</h3>
            <p>收录日常高频痛点与报错定位：知网抓取失败、附件丢失、同步空间不足、插件冲突与升级异常。</p>
          </div>
          <span class="zh-card-path">/faq/ →</span>
        </a>
      </div>

      <div class="zh-note-bar">
        <div>
          <strong>附：站长自研插件</strong> — 在整理第三方插件教程之外，这里也顺带记录我自己开发的一些 Zotero 小插件与使用说明，后续会随新工具持续补充。
        </div>
        <a class="zh-note-link" href="/plugins/originals/">查看自研插件 →</a>
      </div>
    </section>

    <section class="zh-section">
      <div class="zh-section-head">
        <h2>精选与近期专题</h2>
        <span>按科研高频检索需求持续补充教程与工具</span>
      </div>
      <div class="zh-faq-grid">
        <a class="zh-faq-row" href="/word/indent-demo/" target="_blank" rel="noopener">Word 段落缩进交互演示：拖动标尺看效果<span>动手试试</span></a>
        <a class="zh-faq-row" href="/word/dichotomous-key-demo/" target="_blank" rel="noopener">Word 检索表制表位交互演示：右端编号和学名一起对齐<span>动手试试</span></a>
        <a class="zh-faq-row" href="/word/dichotomous-key-tab-stops">Word 检索表排版：用制表位代替空格<span>Word 排版</span></a>
        <a class="zh-faq-row" href="/word/paragraph-indent-markers">Word 首行缩进、悬挂缩进怎么区分？<span>Word 排版</span></a>
        <a class="zh-faq-row" href="/guide/batch-import-chinese-papers">Zotero 批量免费下载中文文献教程<span>使用指南</span></a>
        <a class="zh-faq-row" href="/guide/cite-chinese-papers-in-sci">写 SCI 论文可以引用中文文献吗？<span>使用指南</span></a>
        <a class="zh-faq-row" href="/plugins/originals/scitila">Scitila 思提：中文文献批量下载与 AI 辅助阅读插件<span>自研插件</span></a>
        <a class="zh-faq-row" href="/faq/">知网 / 万方中文文献元数据抓取失败排查清单<span>避坑排查</span></a>
      </div>
    </section>
  </main>
</template>
