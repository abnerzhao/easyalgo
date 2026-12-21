import {
  SECTIONS,
  CATEGORIES,
  SORT_ALGORITHMS,
  ANIMATED_ALGORITHMS,
  ALL_ITEMS,
  ALGO_MAP,
  resolveCodeLine,
} from './algorithms/index.js?v=12';
import {
  renderExplainCard,
  renderVisualStage,
  renderCodeBlock,
  highlightActiveCodeLine,
} from './renderer.js?v=12';
import { renderConceptView } from './views/conceptView.js?v=10';

const SPEED_LEVELS = [
  { label: '0.25x', ms: 1400 },
  { label: '0.5x', ms: 900 },
  { label: '1.0x', ms: 560 },
  { label: '2.0x', ms: 260 },
  { label: '4.0x', ms: 110 },
];

const CAT_LABEL_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

// 常用中文简称/别名，提升 ⌘K 模糊搜索命中率
const SEARCH_ALIASES = {
  quick: '快排 quicksort',
  bubble: '冒泡',
  selection: '选择排序',
  insertion: '插排',
  shell: '希尔',
  merge: '归并',
  heap: '堆排',
  counting: '计数',
  radix: '基数',
  'binary-search': '二分',
  'rotated-search': '旋转二分 lc33',
  'bfs-maze': '广搜 迷宫 最短路',
  'dfs-islands': '深搜 岛屿 lc200',
  'fast-pow': '快速幂 lc50',
  'quick-select': 'topk 第k大 快选 lc215',
  'max-subarray': '最大子段和 lc53',
  permutations: '全排列 回溯 lc46',
  subsets: '子集 lc78',
  'combination-sum': '组合总和 lc39',
  'n-queens': 'n皇后 八皇后 lc51',
  'climbing-stairs': '爬楼梯 斐波那契 lc70',
  'house-robber': '打家劫舍 lc198',
  'coin-change': '零钱兑换 找零 lc322',
  'knapsack-01': '背包 01背包 0-1背包',
  'lis-dp': 'lis 最长上升子序列 最长递增子序列 lc300',
  'edit-distance': '编辑距离 lc72',
  'jump-game': '跳跃游戏 lc55',
  'assign-cookies': '分发饼干 lc455',
  'buy-sell-stock': '买卖股票 lc122',
  'interval-schedule': '区间调度 会议 lc435',
  'big-o-growth': 'bigo 大o 复杂度',
  'dynamic-array': '动态数组 扩容 arraylist slice',
  'move-zeroes': '移动零 双指针 lc283',
  'container-water': '盛水容器 双指针 lc11',
  'longest-substring': '滑窗 滑动窗口 无重复子串 lc3',
  'three-sum': '三数之和 双指针 lc15',
  'prefix-sum': '前缀和 区间和 lc303',
  'merge-intervals': '合并区间 lc56',
  'kmp-search': 'kmp 模式匹配 字符串 lc28',
  'reverse-list': '反转链表 lc206',
  'linked-list-cycle': '环形链表 快慢指针 lc141',
  'merge-two-lists': '合并链表 lc21',
  'lru-cache': 'lru 缓存淘汰 lc146',
  'skip-list': '跳表 skiplist redis zset 多层索引',
  'valid-parentheses': '有效括号 括号匹配 lc20',
  'queue-by-stacks': '双栈队列 用栈实现队列 lc232',
  'daily-temperatures': '单调栈 每日温度 lc739',
  'sliding-window-max': '单调队列 滑动窗口最大值 lc239',
  'two-sum': '两数之和 哈希 lc1',
  'group-anagrams': '异位词分组 lc49',
  'longest-consecutive': '最长连续序列 lc128',
  'hash-collision': '哈希冲突 链地址法',
  'bloom-filter': '布隆过滤器 缓存穿透',
  'level-order': '层序遍历 二叉树 bfs lc102',
  'invert-tree': '翻转二叉树 lc226',
  'max-depth': '最大深度 二叉树 lc104',
  'bst-search': 'bst 二叉搜索树 lc700',
  'lca-tree': 'lca 最近公共祖先 lc236',
  'trie-prefix': 'trie 字典树 前缀树 lc208',
  'red-black-tree': '红黑树 rbtree 自平衡 treemap epoll',
  'bplus-tree': 'b+树 b+ btree mysql innodb 索引 范围查询',
  'top-k-heap': 'topk 小顶堆 优先队列',
  'median-stream': '中位数 对顶堆 lc295',
  'topological-sort': '拓扑排序 课程表 kahn lc207',
  dijkstra: '最短路 最短路径 迪杰斯特拉',
  'union-find': '并查集 dsu 省份数量 lc547',
  'single-number': '异或 xor 只出现一次 lc136',
  'hamming-weight': '位1个数 汉明重量 位运算 lc191',
};

function loadSeenSet() {
  try {
    const raw = JSON.parse(localStorage.getItem('easyalgo-seen') || '[]');
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

function saveSeenSet(set) {
  try {
    localStorage.setItem('easyalgo-seen', JSON.stringify(Array.from(set)));
  } catch {
    // 忽略隐私模式存储限制
  }
}

const state = {
  algoId: 'bubble',
  lang: localStorage.getItem('easyalgo-lang') || 'java',
  expandedCats: new Set(['sort']),
  seen: loadSeenSet(),
  frames: [],
  frameIdx: 0,
  minVal: 0,
  maxVal: 100,
  playing: false,
  speedLevel: 3,
  timer: null,
  searchOpen: false,
  searchMatches: [],
  searchActiveIdx: 0,
};

// DOM 引用
const els = {
  algoNav: document.getElementById('algo-nav'),
  sidebar: document.getElementById('sidebar'),
  sidebarBackdrop: document.getElementById('sidebar-backdrop'),
  btnMenu: document.getElementById('btn-menu'),
  btnCloseMenu: document.getElementById('btn-close-menu'),
  btnSearch: document.getElementById('btn-search'),
  themeBtns: document.querySelectorAll('[data-theme-target]'),
  btnCompare: document.getElementById('btn-compare'),
  compareModal: document.getElementById('compare-modal'),
  modalBackdrop: document.getElementById('modal-backdrop'),
  btnCloseModal: document.getElementById('btn-close-modal'),
  compareTbody: document.querySelector('#compare-table tbody'),

  searchModal: document.getElementById('search-modal'),
  searchBackdrop: document.getElementById('search-backdrop'),
  searchInput: document.getElementById('search-input'),
  searchResults: document.getElementById('search-results'),
  searchProgress: document.getElementById('search-progress'),

  conceptPage: document.getElementById('concept-page'),
  explainCard: document.getElementById('explain-card'),
  workspaceGrid: document.getElementById('workspace-grid'),
  actionBadge: document.getElementById('action-badge'),
  actionDesc: document.getElementById('action-desc'),
  statsGroup: document.getElementById('stats-group'),
  liveCodeLn: document.getElementById('live-code-ln'),
  liveCodeText: document.getElementById('live-code-text'),
  visualStage: document.getElementById('visual-stage'),
  auxStage: document.getElementById('aux-stage'),

  btnPlay: document.getElementById('btn-play'),
  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  btnReset: document.getElementById('btn-reset'),
  progressSlider: document.getElementById('progress-slider'),
  progressMarkers: document.getElementById('progress-markers'),
  speedSlider: document.getElementById('speed-slider'),
  speedLabel: document.getElementById('speed-label'),

  langBtns: document.querySelectorAll('[data-lang]'),
  codeContainer: document.getElementById('code-container'),
  btnCopy: document.getElementById('btn-copy'),
};

// -------------------- 刷题进度 --------------------
function markSeen(id) {
  if (!id || state.seen.has(id)) return;
  state.seen.add(id);
  saveSeenSet(state.seen);
  renderNav();
  refreshExplainSeenBtn();
}

function toggleSeen(id) {
  if (!id) return;
  if (state.seen.has(id)) state.seen.delete(id);
  else state.seen.add(id);
  saveSeenSet(state.seen);
  renderNav();
  refreshExplainSeenBtn();
}

function refreshExplainSeenBtn() {
  const btn = els.explainCard.querySelector('.btn-seen-toggle');
  if (!btn) return;
  const isSeen = state.seen.has(state.algoId);
  btn.classList.toggle('is-seen', isSeen);
  btn.textContent = isSeen ? '✓ 已学' : '○ 标记已学';
}

function getSeenAlgoCount() {
  return ANIMATED_ALGORITHMS.filter((a) => state.seen.has(a.id)).length;
}

// -------------------- 主题切换（默认浅色） --------------------
function initTheme() {
  const saved = localStorage.getItem('easyalgo-theme');
  applyTheme(saved === 'dark' ? 'dark' : 'light');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  els.themeBtns.forEach((btn) => {
    const isActive = btn.dataset.themeTarget === theme;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
  localStorage.setItem('easyalgo-theme', theme);
}

// -------------------- 编程语言切换 --------------------
function applyLang(lang) {
  state.lang = ['java', 'python', 'go'].includes(lang) ? lang : 'java';
  localStorage.setItem('easyalgo-lang', state.lang);
  els.langBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
  const item = ALGO_MAP[state.algoId];
  if (!item) return;
  if (item.viewType === 'concept') {
    renderConceptView(els.conceptPage, item, ALGO_MAP, state.lang, applyLang, (id) => selectAlgorithm(id, false));
  } else {
    renderCodeBlock(els.codeContainer, item, state.lang);
    updateCodeHighlight();
  }
}

// -------------------- 15 大分类三篇章手风琴侧导 --------------------
function renderNav() {
  els.algoNav.innerHTML = SECTIONS.map((sec) => {
    const cats = CATEGORIES.filter((c) => c.section === sec.id);
    const catsHtml = cats
      .map((cat) => {
        const items = ALL_ITEMS.filter((a) => a.category === cat.id);
        const expanded = state.expandedCats.has(cat.id);
        const itemsHtml = expanded
          ? `<div class="nav-group-items">${items
              .map((a) => {
                const isConcept = a.viewType === 'concept';
                const label = isConcept ? a.navLabel : a.name;
                const seenMark = !isConcept && state.seen.has(a.id)
                  ? '<span class="nav-seen-mark" title="已学习">✓</span>'
                  : '';
                return `
              <button class="nav-item ${isConcept ? 'nav-item-concept' : ''} ${a.id === state.algoId ? 'active' : ''}" data-algo="${a.id}" type="button">
                <span class="nav-item-left">${seenMark}<span class="nav-item-name">${label}</span></span>
                ${a.tag ? `<span class="nav-item-badge ${isConcept ? 'badge-concept' : ''}">${a.tag}</span>` : ''}
              </button>`;
              })
              .join('')}</div>`
          : '';

        return `
          <div class="nav-group ${expanded ? 'is-open' : ''}">
            <button class="nav-group-btn" data-cat="${cat.id}" type="button" aria-expanded="${expanded}">
              <span class="nav-group-left">
                <span class="nav-caret">${expanded ? '▾' : '▸'}</span>
                <span>${cat.label}</span>
              </span>
            </button>
            ${itemsHtml}
          </div>`;
      })
      .join('');

    return `
      <div class="nav-section">
        <div class="nav-section-title">${sec.label}</div>
        ${catsHtml}
      </div>`;
  }).join('');

  els.algoNav.querySelectorAll('.nav-group-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const catId = btn.dataset.cat;
      if (state.expandedCats.has(catId)) state.expandedCats.delete(catId);
      else state.expandedCats.add(catId);
      renderNav();
    });
  });

  els.algoNav.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectAlgorithm(btn.dataset.algo, false);
      closeMobileMenu();
    });
  });
}

// -------------------- ⌘K 快捷搜索弹窗 --------------------
function filterSearchItems(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    // 默认展示当前分类 + 热门精选前 12 项
    return ALL_ITEMS.filter((a) => a.viewType !== 'concept').slice(0, 12);
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  return ALL_ITEMS.filter((item) => {
    const haystack = [
      item.name,
      item.navLabel || '',
      item.enName || '',
      item.tag || '',
      CAT_LABEL_MAP[item.category] || '',
      SEARCH_ALIASES[item.id] || '',
    ]
      .join(' ')
      .toLowerCase();
    return tokens.every((t) => haystack.includes(t));
  }).slice(0, 16);
}

function renderSearchResults() {
  const matches = state.searchMatches;
  els.searchProgress.textContent = `已学 ${getSeenAlgoCount()} / ${ANIMATED_ALGORITHMS.length}`;

  if (!matches.length) {
    els.searchResults.innerHTML = '<div class="search-empty">未找到匹配的算法或面试题，换个关键词试试</div>';
    return;
  }

  els.searchResults.innerHTML = matches
    .map((item, idx) => {
      const isConcept = item.viewType === 'concept';
      const active = idx === state.searchActiveIdx ? 'is-active' : '';
      const seenIcon = !isConcept && state.seen.has(item.id)
        ? '<span class="search-seen" title="已学">✓</span>'
        : '';
      const catLabel = CAT_LABEL_MAP[item.category] || '';
      return `
        <button class="search-item ${active}" data-search-idx="${idx}" type="button">
          <div class="search-item-main">
            ${seenIcon}
            <span class="search-item-name">${item.name}</span>
            ${item.enName ? `<span class="search-item-en">${item.enName}</span>` : ''}
          </div>
          <div class="search-item-meta">
            <span class="search-cat">${catLabel}</span>
            ${item.tag ? `<span class="nav-item-badge ${isConcept ? 'badge-concept' : ''}">${item.tag}</span>` : ''}
          </div>
        </button>`;
    })
    .join('');

  els.searchResults.querySelectorAll('.search-item').forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      state.searchActiveIdx = Number(btn.dataset.searchIdx);
      els.searchResults.querySelectorAll('.search-item').forEach((el, i) => {
        el.classList.toggle('is-active', i === state.searchActiveIdx);
      });
    });
    btn.addEventListener('click', () => {
      const picked = state.searchMatches[Number(btn.dataset.searchIdx)];
      if (picked) {
        closeSearchModal();
        selectAlgorithm(picked.id, false);
      }
    });
  });

  const activeEl = els.searchResults.querySelector('.search-item.is-active');
  if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
}

function openSearchModal() {
  state.searchOpen = true;
  els.searchModal.classList.remove('hidden');
  els.searchInput.value = '';
  state.searchMatches = filterSearchItems('');
  state.searchActiveIdx = 0;
  renderSearchResults();
  requestAnimationFrame(() => els.searchInput.focus());
}

function closeSearchModal() {
  state.searchOpen = false;
  els.searchModal.classList.add('hidden');
}

// -------------------- 进度条关键帧断点（小绿点） --------------------
function computeKeyMarkers(frames) {
  const total = frames.length;
  if (total < 4) return [];

  const keyRegex = /(收集|找到|凑齐|命中|新纪录|套圈|解|就位|匹配|汇合|完成)/;
  let candidates = [];
  for (let i = 1; i < total - 1; i++) {
    const f = frames[i];
    if (f.action === 'sorted' || (f.badge && keyRegex.test(f.badge))) {
      candidates.push({ idx: i, badge: f.badge, desc: f.desc });
    }
  }

  // 若关键点过多（超过 8 个，如大排序每步都命中），优先保留含“解/收集/命中/就位”的强里程碑，并均匀抽样至 <= 8 个
  if (candidates.length > 8) {
    const strong = candidates.filter((c) => /(解|收集|命中|凑齐|就位)/.test(c.badge));
    const pool = strong.length > 0 && strong.length <= 8 ? strong : candidates;
    if (pool.length > 8) {
      const step = pool.length / 8;
      candidates = Array.from({ length: 8 }, (_, k) => pool[Math.floor(k * step)]);
    } else {
      candidates = pool;
    }
  }
  return candidates;
}

function renderProgressMarkers() {
  const markers = computeKeyMarkers(state.frames);
  const maxIdx = Math.max(1, state.frames.length - 1);
  if (!markers.length) {
    els.progressMarkers.innerHTML = '';
    return;
  }

  els.progressMarkers.innerHTML = markers
    .map((m) => {
      const pct = (m.idx / maxIdx) * 100;
      const tip = `第 ${m.idx + 1} 步：${m.badge}`;
      return `<button class="progress-marker" data-jump-frame="${m.idx}" style="left:${pct.toFixed(2)}%" type="button" title="${tip}" aria-label="${tip}"></button>`;
    })
    .join('');

  els.progressMarkers.querySelectorAll('.progress-marker').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPlaying(false);
      goToFrame(Number(btn.dataset.jumpFrame));
    });
  });
}

// -------------------- 排序对比总表 --------------------
function getComplexityClass(cx) {
  if (cx.includes('n + k') || cx.includes('d ·') || cx === 'O(n)') return 'cx-fast';
  if (cx.includes('log n') || cx.includes('1.3')) return 'cx-mid';
  return 'cx-slow';
}

function renderCompareTable() {
  els.compareTbody.innerHTML = SORT_ALGORITHMS.map((a) => {
    const c = a.complexity;
    const isCur = a.id === state.algoId ? 'current-row' : '';
    return `
      <tr class="${isCur}" data-algo="${a.id}">
        <td>
          <div class="algo-cell">
            <span class="algo-cell-name">${a.name}</span>
            <span class="algo-cell-en">${a.enName}</span>
          </div>
        </td>
        <td><span class="cat-badge">${a.subCategory || '排序'}</span></td>
        <td class="mono ${getComplexityClass(c.avg)}">${c.avg}</td>
        <td class="mono ${getComplexityClass(c.worst)}">${c.worst}</td>
        <td class="mono ${getComplexityClass(c.best)}">${c.best}</td>
        <td class="mono">${c.space}</td>
        <td>
          <span class="stability-pill ${c.stable ? 'is-stable' : 'is-unstable'}">
            ${c.stable ? '稳定' : '不稳定'}
          </span>
        </td>
        <td>${c.note}</td>
      </tr>`;
  }).join('');

  els.compareTbody.querySelectorAll('tr').forEach((tr) => {
    tr.addEventListener('click', () => {
      closeCompareModal();
      selectAlgorithm(tr.dataset.algo, false);
    });
  });
}

// -------------------- 播放引擎（含 FLIP 检测） --------------------
function stopTimer() {
  if (state.timer) {
    clearTimeout(state.timer);
    state.timer = null;
  }
}

function setPlaying(next) {
  state.playing = next;
  els.btnPlay.textContent = next ? '⏸ 暂停' : '▶ 播放';
  stopTimer();
  if (next) {
    markSeen(state.algoId);
    if (state.frameIdx >= state.frames.length - 1) {
      state.frameIdx = 0;
      renderCurrentFrame(null);
    }
    scheduleTick();
  }
}

function scheduleTick() {
  stopTimer();
  if (!state.playing) return;
  const speed = SPEED_LEVELS[state.speedLevel - 1];
  const curAction = state.frames[state.frameIdx]?.action;
  const delay = curAction === 'swap' || curAction === 'sorted' ? speed.ms * 1.2 : speed.ms;

  state.timer = setTimeout(() => {
    if (state.frameIdx < state.frames.length - 1) {
      goToFrame(state.frameIdx + 1);
      scheduleTick();
    } else {
      setPlaying(false);
    }
  }, delay);
}

function goToFrame(nextIdx) {
  const prevIdx = state.frameIdx;
  const clamped = Math.max(0, Math.min(state.frames.length - 1, nextIdx));
  state.frameIdx = clamped;

  if (clamped > 0) markSeen(state.algoId);

  const algo = ALGO_MAP[state.algoId];
  let flipInfo = null;
  if (algo && algo.viewType === 'bars') {
    const speedMs = SPEED_LEVELS[state.speedLevel - 1].ms;
    const duration = Math.min(340, Math.max(100, Math.round(speedMs * 0.62)));
    const curFrame = state.frames[clamped];
    const prevFrame = state.frames[prevIdx];
    // 前进进入 swap 帧：正向 FLIP 交叉滑过
    if (clamped === prevIdx + 1 && curFrame?.action === 'swap' && curFrame.highlights?.swapping?.length === 2) {
      flipInfo = { pair: curFrame.highlights.swapping, duration };
    }
    // 后退离开 swap 帧：反向 FLIP 滑回原位
    else if (clamped === prevIdx - 1 && prevFrame?.action === 'swap' && prevFrame.highlights?.swapping?.length === 2) {
      flipInfo = { pair: prevFrame.highlights.swapping, duration };
    }
  }

  renderCurrentFrame(flipInfo);
}

function updateCodeHighlight() {
  const algo = ALGO_MAP[state.algoId];
  const frame = state.frames[state.frameIdx];
  if (!algo || !frame) return;

  const lineNum = resolveCodeLine(algo, frame, state.lang);
  const { htmlLine } = highlightActiveCodeLine(els.codeContainer, lineNum, algo, state.lang);
  els.liveCodeLn.textContent = `L${lineNum}`;
  els.liveCodeText.innerHTML = htmlLine || '&nbsp;';
}

function renderStats(algo, frame) {
  const stepHtml = `<span class="stat-item">步骤 <strong>${state.frameIdx + 1} / ${state.frames.length}</strong></span>`;
  if (algo.viewType === 'bars' && frame.stats) {
    els.statsGroup.innerHTML = `
      <span class="stat-item">比较 <strong>${frame.stats.comparisons}</strong></span>
      <span class="stat-item">交换/移动 <strong>${frame.stats.swaps}</strong></span>
      ${stepHtml}`;
  } else if (frame.stats && frame.stats.primaryLabel) {
    els.statsGroup.innerHTML = `
      <span class="stat-item">${frame.stats.primaryLabel} <strong>${frame.stats.primaryVal}</strong></span>
      ${stepHtml}`;
  } else {
    els.statsGroup.innerHTML = stepHtml;
  }
}

function renderCurrentFrame(flipInfo = null) {
  const algo = ALGO_MAP[state.algoId];
  const frame = state.frames[state.frameIdx];
  if (!algo || !frame) return;

  els.actionBadge.textContent = frame.badge;
  els.actionBadge.className = `action-badge badge-${frame.action}`;
  els.actionDesc.textContent = frame.desc;

  renderStats(algo, frame);

  els.progressSlider.max = Math.max(0, state.frames.length - 1);
  els.progressSlider.value = state.frameIdx;
  els.btnPrev.disabled = state.frameIdx <= 0;
  els.btnNext.disabled = state.frameIdx >= state.frames.length - 1;

  // 高亮当前所在断点绿点
  els.progressMarkers.querySelectorAll('.progress-marker').forEach((m) => {
    m.classList.toggle('is-current', Number(m.dataset.jumpFrame) === state.frameIdx);
  });

  renderVisualStage(els.visualStage, els.auxStage, frame, algo, state.minVal, state.maxVal, flipInfo);
  updateCodeHighlight();
}

function selectAlgorithm(algoId, autoPlay = false, pushHistory = true) {
  stopTimer();
  const item = ALGO_MAP[algoId];
  if (!item) return;
  state.algoId = algoId;
  state.expandedCats.add(item.category);

  if (pushHistory && window.location.hash !== `#${algoId}`) {
    window.history.pushState(null, '', `#${algoId}`);
  }

  renderNav();
  renderCompareTable();
  els.btnCompare.classList.toggle('hidden', item.category !== 'sort');

  if (item.viewType === 'concept') {
    setPlaying(false);
    els.conceptPage.classList.remove('hidden');
    els.explainCard.classList.add('hidden');
    els.workspaceGrid.classList.add('hidden');
    renderConceptView(els.conceptPage, item, ALGO_MAP, state.lang, applyLang, (id) => selectAlgorithm(id, false));
    return;
  }

  els.conceptPage.classList.add('hidden');
  els.explainCard.classList.remove('hidden');
  els.workspaceGrid.classList.remove('hidden');

  renderExplainCard(els.explainCard, item, state.seen.has(algoId), () => toggleSeen(algoId));
  renderCodeBlock(els.codeContainer, item, state.lang);

  if (item.viewType === 'bars') {
    const data = [...item.defaultData];
    state.frames = item.generateFrames(data);
    state.minVal = data.length ? Math.min(...data) : 0;
    state.maxVal = data.length ? Math.max(...data) : 100;
  } else {
    state.frames = item.generateFrames();
    state.minVal = 0;
    state.maxVal = 100;
  }

  state.frameIdx = 0;
  renderProgressMarkers();
  renderCurrentFrame(null);
  setPlaying(autoPlay);
}

// -------------------- 移动端侧栏 & 弹窗 --------------------
function openMobileMenu() {
  els.sidebar.classList.add('open');
  els.sidebarBackdrop.classList.add('open');
}

function closeMobileMenu() {
  els.sidebar.classList.remove('open');
  els.sidebarBackdrop.classList.remove('open');
}

function openCompareModal() {
  renderCompareTable();
  els.compareModal.classList.remove('hidden');
}

function closeCompareModal() {
  els.compareModal.classList.add('hidden');
}

// -------------------- 事件绑定 --------------------
function bindEvents() {
  els.themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeTarget));
  });

  els.langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  els.btnMenu.addEventListener('click', openMobileMenu);
  els.btnCloseMenu.addEventListener('click', closeMobileMenu);
  els.sidebarBackdrop.addEventListener('click', closeMobileMenu);

  els.btnSearch.addEventListener('click', openSearchModal);
  els.searchBackdrop.addEventListener('click', closeSearchModal);
  els.searchInput.addEventListener('input', (e) => {
    state.searchMatches = filterSearchItems(e.target.value);
    state.searchActiveIdx = 0;
    renderSearchResults();
  });
  els.searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (state.searchMatches.length) {
        state.searchActiveIdx = (state.searchActiveIdx + 1) % state.searchMatches.length;
        renderSearchResults();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (state.searchMatches.length) {
        state.searchActiveIdx = (state.searchActiveIdx - 1 + state.searchMatches.length) % state.searchMatches.length;
        renderSearchResults();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const picked = state.searchMatches[state.searchActiveIdx];
      if (picked) {
        closeSearchModal();
        selectAlgorithm(picked.id, false);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeSearchModal();
    }
  });

  els.btnCompare.addEventListener('click', openCompareModal);
  els.btnCloseModal.addEventListener('click', closeCompareModal);
  els.modalBackdrop.addEventListener('click', closeCompareModal);

  els.btnPlay.addEventListener('click', () => setPlaying(!state.playing));

  els.btnPrev.addEventListener('click', () => {
    setPlaying(false);
    if (state.frameIdx > 0) goToFrame(state.frameIdx - 1);
  });

  els.btnNext.addEventListener('click', () => {
    setPlaying(false);
    if (state.frameIdx < state.frames.length - 1) goToFrame(state.frameIdx + 1);
  });

  els.btnReset.addEventListener('click', () => {
    setPlaying(false);
    goToFrame(0);
  });

  els.progressSlider.addEventListener('input', (e) => {
    setPlaying(false);
    goToFrame(Number(e.target.value));
  });

  els.speedSlider.addEventListener('input', (e) => {
    state.speedLevel = Number(e.target.value);
    els.speedLabel.textContent = SPEED_LEVELS[state.speedLevel - 1].label;
    if (state.playing) scheduleTick();
  });

  els.btnCopy.addEventListener('click', async () => {
    const algo = ALGO_MAP[state.algoId];
    const source = algo.code?.[state.lang] || algo.javaCode || '';
    try {
      await navigator.clipboard.writeText(source);
      els.btnCopy.textContent = '已复制 ✓';
      setTimeout(() => {
        els.btnCopy.textContent = '复制代码';
      }, 1400);
    } catch {
      els.btnCopy.textContent = '复制失败';
      setTimeout(() => {
        els.btnCopy.textContent = '复制代码';
      }, 1400);
    }
  });

  window.addEventListener('keydown', (e) => {
    // ⌘K / Ctrl+K 全局唤起快捷搜索
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.searchOpen) closeSearchModal();
      else openSearchModal();
      return;
    }

    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.key === '/') {
      e.preventDefault();
      openSearchModal();
      return;
    }

    if (e.key === 'Escape') {
      closeSearchModal();
      closeCompareModal();
      closeMobileMenu();
      return;
    }
    if (state.searchOpen || !els.compareModal.classList.contains('hidden')) return;

    if (e.code === 'Space') {
      e.preventDefault();
      setPlaying(!state.playing);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPlaying(false);
      if (state.frameIdx > 0) goToFrame(state.frameIdx - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPlaying(false);
      if (state.frameIdx < state.frames.length - 1) goToFrame(state.frameIdx + 1);
    }
  });
}

// -------------------- 启动（默认暂停、支持 URL Hash 历史路由） --------------------
initTheme();
els.langBtns.forEach((b) => b.classList.toggle('active', b.dataset.lang === state.lang));
bindEvents();

const syncFromHash = () => {
  const target = window.location.hash.replace(/^#/, '');
  if (target && ALGO_MAP[target] && target !== state.algoId) {
    selectAlgorithm(target, false, false);
  }
};
window.addEventListener('hashchange', syncFromHash);
window.addEventListener('popstate', syncFromHash);

const initId = window.location.hash.replace(/^#/, '');
if (ALGO_MAP[initId]) {
  selectAlgorithm(initId, false, false);
} else {
  selectAlgorithm('bubble', false, false);
  window.history.replaceState(null, '', '#bubble');
}
