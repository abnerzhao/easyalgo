// 概念导览页渲染器：思想总结 + 流程图 + 微型示例 + 选型速查 + 三语言万能模板 + 本类经典题直达

import { highlightCodeLine } from '../renderer.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderConceptView(container, guide, algoMap, lang, onLangChange, onSelectAlgo) {
  const flowHtml = guide.flowSteps
    .map(
      (s, i) => `
      <div class="concept-flow-card">
        <div class="concept-flow-title">${escapeHtml(s.title)}</div>
        <p class="concept-flow-desc">${escapeHtml(s.desc)}</p>
      </div>
      ${i < guide.flowSteps.length - 1 ? '<span class="concept-flow-arrow" aria-hidden="true">→</span>' : ''}`
    )
    .join('');

  const exHtml = guide.miniExample.items
    .map((item, i) => `<li><span class="step-num">${i + 1}.</span><span>${escapeHtml(item)}</span></li>`)
    .join('');

  const rowsHtml = guide.compareRows
    .map(
      (r) => `
      <tr>
        <td><strong>${escapeHtml(r.name)}</strong></td>
        <td class="mono">${escapeHtml(r.struct)}</td>
        <td>${escapeHtml(r.scene)}</td>
      </tr>`
    )
    .join('');

  const tplSource = guide.template[lang] || guide.template.java;
  const tplLinesHtml = tplSource
    .split('\n')
    .map(
      (line, idx) => `
      <div class="code-line">
        <span class="code-ln">${idx + 1}</span>
        <span class="code-text">${highlightCodeLine(line, lang)}</span>
      </div>`
    )
    .join('');

  const recCardsHtml = guide.recommendedIds
    .map((id) => algoMap[id])
    .filter(Boolean)
    .map(
      (a) => `
      <button class="concept-rec-card" data-jump-algo="${a.id}" type="button">
        <div class="concept-rec-top">
          <span class="concept-rec-name">${escapeHtml(a.name)}</span>
          ${a.tag ? `<span class="nav-item-badge">${escapeHtml(a.tag)}</span>` : ''}
        </div>
        <p class="concept-rec-desc">${escapeHtml(a.analogy)}</p>
        <span class="concept-rec-go">进入动图演练 →</span>
      </button>`
    )
    .join('');

  container.innerHTML = `
    <div class="card concept-hero">
      <div class="explain-title-row">
        <h1>${escapeHtml(guide.name)}</h1>
        <span class="badge-pill">先懂思想，再刷好题</span>
      </div>
      <div class="analogy-box">${escapeHtml(guide.summary)}</div>
      <div class="concept-flow">${flowHtml}</div>
    </div>

    <div class="concept-grid">
      <div class="card concept-panel">
        <h3>💡 ${escapeHtml(guide.miniExample.title)}</h3>
        <ul class="concept-ex-list">${exHtml}</ul>
      </div>

      <div class="card concept-panel">
        <h3>🧭 常见题型与选型速查</h3>
        <div class="table-wrap">
          <table class="concept-table">
            <thead>
              <tr><th>题型 / 方法</th><th>关键手段</th><th>典型场景</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="card code-card">
      <div class="code-header">
        <div class="concept-tpl-title">🧩 万能思维模板</div>
        <div class="lang-switch" role="tablist">
          <button class="lang-btn ${lang === 'java' ? 'active' : ''}" data-concept-lang="java" type="button">Java</button>
          <button class="lang-btn ${lang === 'python' ? 'active' : ''}" data-concept-lang="python" type="button">Python</button>
          <button class="lang-btn ${lang === 'go' ? 'active' : ''}" data-concept-lang="go" type="button">Go</button>
        </div>
      </div>
      <div class="code-container concept-code-body">${tplLinesHtml}</div>
    </div>

    <div class="card concept-panel">
      <h3>🎯 本分类高频经典题（点击进入交互动画）</h3>
      <div class="concept-rec-grid">${recCardsHtml}</div>
    </div>
  `;

  container.querySelectorAll('[data-concept-lang]').forEach((btn) => {
    btn.addEventListener('click', () => onLangChange(btn.dataset.conceptLang));
  });

  container.querySelectorAll('[data-jump-algo]').forEach((btn) => {
    btn.addEventListener('click', () => onSelectAlgo(btn.dataset.jumpAlgo));
  });
}
