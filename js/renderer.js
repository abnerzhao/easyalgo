// 主渲染协调器：讲解卡、10 种可视化视图分发、Java/Python/Go 代码同步高亮

import { renderSortView } from './views/sortView.js?v=11';
import {
  renderArraySearchView,
  renderGridView,
  renderFastPowView,
  renderPermTreeView,
  renderQueensView,
  renderDp1DView,
  renderDp2DView,
  renderIntervalsView,
  renderGenericTreeView,
  renderDualArrayView,
  renderStockChartView,
} from './views/algoViews.js?v=10';
import {
  renderBigOView,
  renderWaterContainerView,
  renderLinkedListView,
  renderStackQueueView,
  renderHashMapView,
  renderBinaryTreeView,
} from './views/dsViews.js?v=10';
import {
  renderKmpView,
  renderLruView,
  renderBloomView,
  renderGraphView,
  renderBitOpsView,
  renderRbTreeView,
  renderBPlusTreeView,
  renderSkipListView,
} from './views/advancedViews.js?v=12';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const KW_REGEX = {
  java: /\b(void|int|long|boolean|char|for|while|if|else|return|break|continue|new|true|false|List|Integer|ArrayList|Queue|LinkedList|Math|Arrays)\b/g,
  python: /\b(def|for|while|if|elif|else|return|break|continue|in|not|and|or|range|len|min|max|enumerate|True|False|float|deque)\b/g,
  go: /\b(func|int|bool|byte|for|if|else|return|break|continue|range|make|len|append|copy|var|true|false|sort|math|max)\b/g,
};

export function highlightCodeLine(line, lang = 'java') {
  const cmtToken = lang === 'python' ? '#' : '//';
  const cmtIdx = line.indexOf(cmtToken);
  const codePart = cmtIdx >= 0 ? line.slice(0, cmtIdx) : line;
  const cmtPart = cmtIdx >= 0 ? line.slice(cmtIdx) : '';

  const kwRegex = KW_REGEX[lang] || KW_REGEX.java;
  const highlightedCode = escapeHtml(codePart)
    .replace(kwRegex, '<span class="tok-kw">$1</span>')
    .replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');

  const highlightedCmt = cmtPart ? `<span class="tok-cmt">${escapeHtml(cmtPart)}</span>` : '';
  return highlightedCode + highlightedCmt;
}

export function renderExplainCard(container, algo, isSeen = false, onToggleSeen = null) {
  const c = algo.complexity;
  const stepsHtml = algo.steps
    .map(
      (s, i) => `
      <div class="step-chip">
        <span class="step-num">${i + 1}.</span>
        <span>${escapeHtml(s)}</span>
      </div>`
    )
    .join('');

  const isSort = algo.category === 'sort';
  const pillsHtml = isSort
    ? `
      <span class="meta-pill">平均 <strong>${escapeHtml(c.avg)}</strong></span>
      <span class="meta-pill">最坏 <strong>${escapeHtml(c.worst)}</strong></span>
      <span class="meta-pill">空间 <strong>${escapeHtml(c.space)}</strong></span>
      <span class="meta-pill ${c.stable ? 'stable-yes' : 'stable-no'}">
        稳定性 <strong>${c.stable ? '稳定' : '不稳定'}</strong>
      </span>`
    : `
      <span class="meta-pill">时间 <strong>${escapeHtml(c.avg)}</strong></span>
      <span class="meta-pill">空间 <strong>${escapeHtml(c.space)}</strong></span>
      ${algo.tag ? `<span class="meta-pill">题型 <strong>${escapeHtml(algo.tag)}</strong></span>` : ''}`;

  container.innerHTML = `
    <div class="explain-head">
      <div class="explain-title-bar">
        <div class="explain-title-row">
          <h1>${escapeHtml(algo.name)}</h1>
          <span class="explain-en">${escapeHtml(algo.enName)}</span>
          ${algo.tag && !isSort ? `<span class="badge-pill">${escapeHtml(algo.tag)}</span>` : ''}
        </div>
        <button class="btn-seen-toggle ${isSeen ? 'is-seen' : ''}" type="button" title="切换已学标记">
          ${isSeen ? '✓ 已学' : '○ 标记已学'}
        </button>
      </div>
      <div class="analogy-box">${escapeHtml(algo.analogy)}</div>
    </div>

    <div class="steps-list">${stepsHtml}</div>

    <div class="explain-meta-footer">
      <div class="meta-pills">${pillsHtml}</div>
      <div class="explain-note">💡 ${escapeHtml(c.note)}</div>
    </div>
  `;

  const seenBtn = container.querySelector('.btn-seen-toggle');
  if (seenBtn && onToggleSeen) {
    seenBtn.addEventListener('click', onToggleSeen);
  }
}

export function renderVisualStage(stageEl, auxEl, frame, algo, minVal, maxVal, flipInfo = null) {
  if (algo.viewType === 'bars') {
    renderSortView(stageEl, auxEl, frame, minVal, maxVal, flipInfo);
    return;
  }

  auxEl.classList.add('hidden');
  auxEl.innerHTML = '';

  const v = frame.view;
  if (!v) return;

  switch (v.type) {
    case 'array-search':
      renderArraySearchView(stageEl, v);
      break;
    case 'grid':
      renderGridView(stageEl, v);
      break;
    case 'fast-pow':
      renderFastPowView(stageEl, v);
      break;
    case 'perm-tree':
      renderPermTreeView(stageEl, v, frame.action);
      break;
    case 'generic-tree':
      renderGenericTreeView(stageEl, v, frame.action);
      break;
    case 'queens':
      renderQueensView(stageEl, v);
      break;
    case 'dp1d':
      renderDp1DView(stageEl, v);
      break;
    case 'dp2d':
      renderDp2DView(stageEl, v);
      break;
    case 'intervals':
      renderIntervalsView(stageEl, v);
      break;
    case 'dual-array':
      renderDualArrayView(stageEl, v);
      break;
    case 'stock-chart':
      renderStockChartView(stageEl, v);
      break;
    case 'big-o':
      renderBigOView(stageEl, v);
      break;
    case 'water-container':
      renderWaterContainerView(stageEl, v);
      break;
    case 'linked-list':
      renderLinkedListView(stageEl, v);
      break;
    case 'stack-queue':
      renderStackQueueView(stageEl, v);
      break;
    case 'hash-map':
      renderHashMapView(stageEl, v);
      break;
    case 'binary-tree':
      renderBinaryTreeView(stageEl, v);
      break;
    case 'kmp':
      renderKmpView(stageEl, v);
      break;
    case 'lru':
      renderLruView(stageEl, v);
      break;
    case 'bloom':
      renderBloomView(stageEl, v);
      break;
    case 'graph':
      renderGraphView(stageEl, v);
      break;
    case 'bit-ops':
      renderBitOpsView(stageEl, v);
      break;
    case 'rb-tree':
      renderRbTreeView(stageEl, v);
      break;
    case 'bplus-tree':
      renderBPlusTreeView(stageEl, v);
      break;
    case 'skip-list':
      renderSkipListView(stageEl, v);
      break;
    default:
      stageEl.innerHTML = '';
  }
}

export function renderCodeBlock(container, algo, lang = 'java') {
  const source = algo.code?.[lang] || algo.javaCode || '';
  const lines = source.split('\n');
  container.innerHTML = lines
    .map(
      (line, idx) => `
      <div class="code-line" data-line="${idx + 1}">
        <span class="code-marker" aria-hidden="true">▸</span>
        <span class="code-ln">${idx + 1}</span>
        <span class="code-text">${highlightCodeLine(line, lang)}</span>
      </div>`
    )
    .join('');
}

export function highlightActiveCodeLine(container, lineNumber, algo, lang = 'java') {
  const prev = container.querySelector('.code-line.active');
  if (prev) prev.classList.remove('active');

  const target = container.querySelector(`.code-line[data-line="${lineNumber}"]`);
  if (target) {
    target.classList.add('active');
    const top = target.offsetTop;
    const height = target.offsetHeight;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;
    if (top < viewTop + 16 || top + height > viewBottom - 16) {
      container.scrollTo({
        top: Math.max(0, top - container.clientHeight / 2 + height / 2),
        behavior: 'smooth',
      });
    }
  }

  const lines = (algo.code?.[lang] || algo.javaCode || '').split('\n');
  const rawLine = (lines[lineNumber - 1] || '').trim();
  return { rawLine, htmlLine: highlightCodeLine(rawLine, lang) };
}
