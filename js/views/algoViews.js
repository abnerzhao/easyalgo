// 通用算法专属可视化视图：搜索数组 / 网格迷宫与岛屿 / 快速幂 / 全排列决策树 / N皇后棋盘 / 1D DP / 2D DP / 区间甘特图

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// 1. 区间搜索 / 快速选择 / 跳跃游戏数组视图
export function renderArraySearchView(stageEl, v) {
  const [rStart, rEnd] = v.activeRange || [0, v.array.length - 1];
  const comparing = v.comparing || [];
  const pivot = v.pivot || [];
  const found = v.found || [];
  const pointers = v.pointers || {};

  const metaHtml = (v.meta || [])
    .map((m) => `<span class="viz-meta-pill">${escapeHtml(m)}</span>`)
    .join('');

  const boxesHtml = v.array
    .map((val, idx) => {
      const outside = idx < rStart || idx > rEnd;
      let cls = 'arr-box';
      if (found.includes(idx)) cls += ' is-found';
      else if (pivot.includes(idx)) cls += ' is-pivot';
      else if (comparing.includes(idx)) cls += ' is-comparing';
      else if (outside) cls += ' is-excluded';
      else cls += ' is-active-range';

      const ptr = pointers[idx]
        ? `<span class="arr-ptr">${escapeHtml(pointers[idx])}</span>`
        : '';

      return `
        <div class="arr-cell-wrap">
          <div class="${cls}">
            <span class="arr-val">${val}</span>
          </div>
          <span class="arr-idx">${idx}</span>
          ${ptr}
        </div>`;
    })
    .join('');

  stageEl.innerHTML = `
    <div class="viz-meta-row">${metaHtml}</div>
    <div class="arr-row">${boxesHtml}</div>
  `;
}

// 2. 二维网格（BFS 迷宫 / DFS 岛屿）
export function renderGridView(stageEl, v) {
  const cols = v.cells[0]?.length || 5;
  const cellsHtml = v.cells
    .flatMap((row) =>
      row.map(
        (c) => `<div class="grid-cell cell-${c.state}">${escapeHtml(c.label)}</div>`
      )
    )
    .join('');

  const legend =
    v.mode === 'bfs'
      ? `<span><i class="dot dot-pivot"></i>起点/终点</span>
         <span><i class="dot dot-comparing"></i>当前队头</span>
         <span><i class="dot dot-group"></i>已探索层</span>
         <span><i class="dot dot-sorted"></i>最短路径</span>`
      : `<span><i class="dot dot-default"></i>未访问陆地</span>
         <span><i class="dot dot-comparing"></i>当前 DFS</span>
         <span><i class="dot dot-sorted"></i>已染色岛屿</span>`;

  stageEl.innerHTML = `
    <div class="legend-bar">${legend}</div>
    <div class="grid-stage-wrap">
      <div class="viz-grid" style="grid-template-columns: repeat(${cols}, 48px)">
        ${cellsHtml}
      </div>
    </div>
    <div class="viz-info-bar">${escapeHtml(v.info || '')}</div>
  `;
}

// 3. 快速幂分治视图
export function renderFastPowView(stageEl, v) {
  const bitsHtml = v.bits
    .map((b, idx) => {
      const isCur = idx === v.activeBit;
      const done = v.activeBit >= 0 && idx > v.activeBit;
      const cls = isCur ? 'bit-box is-cur' : done ? 'bit-box is-done' : 'bit-box';
      const weight = 1 << (v.bits.length - 1 - idx);
      return `
        <div class="bit-col">
          <div class="${cls}">${b}</div>
          <span class="bit-weight">2^${weight}</span>
        </div>`;
    })
    .join('');

  const historyHtml =
    v.history.length > 0
      ? v.history.map((h, i) => `<div class="pow-log-item"><span class="mono">${i + 1}.</span> ${escapeHtml(h)}</div>`).join('')
      : '<div class="pow-log-empty">点击播放或下一步，观察二进制拆解过程</div>';

  stageEl.innerHTML = `
    <div class="pow-wrap">
      <div class="pow-cards">
        <div class="pow-stat-card">
          <span class="pow-stat-label">目标表达式</span>
          <strong class="mono">${escapeHtml(v.expr)}</strong>
        </div>
        <div class="pow-stat-card">
          <span class="pow-stat-label">当前底数 base</span>
          <strong class="mono" style="color:var(--primary)">${v.base}</strong>
        </div>
        <div class="pow-stat-card">
          <span class="pow-stat-label">剩余指数 n</span>
          <strong class="mono" style="color:var(--comparing)">${v.n}</strong>
        </div>
        <div class="pow-stat-card">
          <span class="pow-stat-label">累计答案 ans</span>
          <strong class="mono" style="color:var(--sorted)">${v.ans}</strong>
        </div>
      </div>
      <div class="pow-bits-box">
        <span class="pow-bits-title">指数 10 的二进制拆解（从右往左逐位扫描）：</span>
        <div class="pow-bits-row">${bitsHtml}</div>
      </div>
      <div class="pow-log">${historyHtml}</div>
    </div>
  `;
}

// 4. LC 46 全排列 SVG 决策树
const PERM_NODES = {
  '': { id: '', parent: null, label: '[]', x: 230, y: 22, w: 34 },
  '1': { id: '1', parent: '', label: '1', x: 78, y: 82, w: 32 },
  '2': { id: '2', parent: '', label: '2', x: 230, y: 82, w: 32 },
  '3': { id: '3', parent: '', label: '3', x: 382, y: 82, w: 32 },
  '1,2': { id: '1,2', parent: '1', label: '12', x: 44, y: 146, w: 36 },
  '1,3': { id: '1,3', parent: '1', label: '13', x: 112, y: 146, w: 36 },
  '2,1': { id: '2,1', parent: '2', label: '21', x: 196, y: 146, w: 36 },
  '2,3': { id: '2,3', parent: '2', label: '23', x: 264, y: 146, w: 36 },
  '3,1': { id: '3,1', parent: '3', label: '31', x: 348, y: 146, w: 36 },
  '3,2': { id: '3,2', parent: '3', label: '32', x: 416, y: 146, w: 36 },
  '1,2,3': { id: '1,2,3', parent: '1,2', label: '123', x: 44, y: 208, w: 42 },
  '1,3,2': { id: '1,3,2', parent: '1,3', label: '132', x: 112, y: 208, w: 42 },
  '2,1,3': { id: '2,1,3', parent: '2,1', label: '213', x: 196, y: 208, w: 42 },
  '2,3,1': { id: '2,3,1', parent: '2,3', label: '231', x: 264, y: 208, w: 42 },
  '3,1,2': { id: '3,1,2', parent: '3,1', label: '312', x: 348, y: 208, w: 42 },
  '3,2,1': { id: '3,2,1', parent: '3,2', label: '321', x: 416, y: 208, w: 42 },
};
const PERM_EDGES = Object.values(PERM_NODES)
  .filter((n) => n.parent !== null)
  .map((n) => ({ from: n.parent, to: n.id }));

export function renderPermTreeView(stageEl, v, frameAction) {
  const visited = new Set(v.visited);
  const doneLeaves = new Set(v.doneLeaves);
  const activeNodes = new Set(v.activeNodes);
  const activeEdges = new Set(v.activeEdges);

  let svgContent = '';
  for (const e of PERM_EDGES) {
    const p = PERM_NODES[e.from];
    const c = PERM_NODES[e.to];
    const key = `${e.from}->${e.to}`;
    const isBack = v.backEdge === key;
    const isActive = activeEdges.has(key);
    const stroke = isBack
      ? 'var(--comparing)'
      : isActive
        ? frameAction === 'sorted'
          ? 'var(--sorted)'
          : 'var(--primary)'
        : 'var(--border)';
    const dash = isBack ? 'stroke-dasharray="5 3"' : '';
    const op = isBack || isActive ? 1 : visited.has(e.to) ? 0.55 : 0.3;
    svgContent += `<line x1="${p.x}" y1="${p.y + 11}" x2="${c.x}" y2="${c.y - 11}"
      stroke="${stroke}" stroke-width="${isBack || isActive ? 2.4 : 1.3}" stroke-opacity="${op}" ${dash} />`;
  }

  for (const n of Object.values(PERM_NODES)) {
    const isCur = v.nodeId === n.id;
    const isAct = activeNodes.has(n.id);
    const isDone = doneLeaves.has(n.id);
    let fill = 'var(--surface)';
    let stroke = 'var(--border)';
    let textFill = 'var(--text-muted)';
    let op = visited.has(n.id) ? 0.9 : 0.45;

    if (isDone && !isCur) {
      stroke = 'var(--sorted)';
      textFill = 'var(--sorted)';
      op = 1;
    }
    if (isAct && !isCur) {
      stroke = 'var(--primary)';
      textFill = 'var(--primary)';
      op = 1;
    }
    if (isCur) {
      const col =
        frameAction === 'sorted' || frameAction === 'done'
          ? 'var(--sorted)'
          : frameAction === 'compare'
            ? 'var(--comparing)'
            : 'var(--primary)';
      fill = col;
      stroke = col;
      textFill = '#ffffff';
      op = 1;
    }

    svgContent += `<g opacity="${op}">
      <rect x="${n.x - n.w / 2}" y="${n.y - 11}" width="${n.w}" height="22" rx="10"
        fill="${fill}" stroke="${stroke}" stroke-width="${isCur ? 2 : 1.3}" />
      <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="11.5" font-weight="600"
        fill="${textFill}" font-family="ui-monospace, monospace">${n.label}</text>
    </g>`;
  }

  const pathHtml = [0, 1, 2]
    .map((i) => `<span class="slot-pill ${v.path[i] !== undefined ? 'filled' : ''}">${v.path[i] ?? '_'}</span>`)
    .join('');

  const usedHtml = [1, 2, 3]
    .map((num, i) => `<span class="slot-pill ${v.used[i] ? 'filled' : ''}">${num}:${v.used[i] ? 'T' : 'F'}</span>`)
    .join('');

  const resHtml = Array.from({ length: 6 }, (_, i) => {
    const item = v.res[i];
    const cls = item
      ? i === v.justCollectedIdx
        ? 'res-pill is-new'
        : 'res-pill is-done'
      : 'res-pill';
    return `<span class="${cls}">${item ? `[${item.join(',')}]` : '—'}</span>`;
  }).join('');

  stageEl.innerHTML = `
    <div class="perm-wrap">
      <svg class="perm-svg" viewBox="0 0 460 232" role="img" aria-label="全排列决策树">${svgContent}</svg>
      <div class="perm-status-row">
        <div class="perm-group"><span class="perm-label">path</span>${pathHtml}</div>
        <div class="perm-group"><span class="perm-label">used[]</span>${usedHtml}</div>
      </div>
      <div class="perm-res-row"><span class="perm-label">res (${v.res.length}/6)</span>${resHtml}</div>
    </div>
  `;
}

// 5. LC 51 N 皇后 4×4 棋盘
export function renderQueensView(stageEl, v) {
  const n = v.n;
  let cellsHtml = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const dark = (r + c) % 2 === 1;
      const hasQ = v.queens[r] === c;
      const isTry = v.tryCell && v.tryCell[0] === r && v.tryCell[1] === c;
      const isConflict = v.conflictCell && v.conflictCell[0] === r && v.conflictCell[1] === c;
      let cls = `chess-cell ${dark ? 'chess-dark' : 'chess-light'}`;
      if (isConflict) cls += ' chess-conflict';
      else if (isTry) cls += ' chess-try';
      else if (hasQ) cls += ' chess-queen';

      cellsHtml += `<div class="${cls}">${hasQ ? '♛' : isConflict ? '✕' : ''}</div>`;
    }
  }

  const solsHtml =
    v.solutions.length > 0
      ? v.solutions.map((s, i) => `<span class="res-pill is-done">解${i + 1}: [${s.join(',')}]</span>`).join('')
      : '<span class="viz-muted">尚未凑满 4 个皇后</span>';

  stageEl.innerHTML = `
    <div class="queens-wrap">
      <div class="chess-board" style="grid-template-columns: repeat(${n}, 54px)">
        ${cellsHtml}
      </div>
      <div class="queens-sols">
        <span class="perm-label">已找到解 (${v.solutions.length}/2)</span>
        ${solsHtml}
      </div>
    </div>
  `;
}

// 6. 1D DP 状态转移视图（爬楼梯 / 零钱兑换）
export function renderDp1DView(stageEl, v) {
  const fromSet = new Set(v.fromIndices || []);
  const cellsHtml = v.dp
    .map((val, i) => {
      let cls = 'dp-cell';
      if (i === v.activeIdx) cls += ' is-active';
      else if (fromSet.has(i)) cls += ' is-from';
      return `
        <div class="dp-col">
          <div class="${cls}">${val === null ? '·' : val}</div>
          <span class="dp-idx">${i}</span>
        </div>`;
    })
    .join('');

  stageEl.innerHTML = `
    <div class="dp-wrap">
      <div class="viz-meta-row">
        <span class="viz-meta-pill">${escapeHtml(v.title)}</span>
      </div>
      <div class="dp-row">${cellsHtml}</div>
      <div class="dp-formula">${escapeHtml(v.formula || '')}</div>
    </div>
  `;
}

// 7. 2D DP 矩阵视图（0-1 背包 / 编辑距离通用）
export function renderDp2DView(stageEl, v) {
  const topPills = v.topMeta
    ? v.topMeta.map((t) => `<span class="viz-meta-pill">${escapeHtml(t)}</span>`).join('')
    : (v.items || []).map((it) => `<span class="viz-meta-pill">${it.name}: 重${it.w} / 值${it.v}</span>`).join('');

  const corner = v.cornerLabel || '物品 \\ 容量';
  const colLabels = v.colLabels || Array.from({ length: (v.W ?? (v.dp[0].length - 1)) + 1 }, (_, c) => String(c));
  const rowLabels =
    v.rowLabels ||
    v.dp.map((_, r) => (r === 0 ? '0件' : `${v.items[r - 1].name} (w=${v.items[r - 1].w},v=${v.items[r - 1].v})`));

  let head = `<th>${escapeHtml(corner)}</th>`;
  for (const cl of colLabels) head += `<th>${escapeHtml(cl)}</th>`;

  let body = '';
  for (let r = 0; r < v.dp.length; r++) {
    let tds = `<td class="dp2d-row-head">${escapeHtml(rowLabels[r])}</td>`;
    for (let c = 0; c < v.dp[r].length; c++) {
      const val = v.dp[r][c];
      const isCur = v.cur && v.cur[0] === r && v.cur[1] === c;
      const isSkip = v.fromSkip && v.fromSkip[0] === r && v.fromSkip[1] === c;
      const isPick = v.fromPick && v.fromPick[0] === r && v.fromPick[1] === c;
      let cls = 'dp2d-td';
      if (isCur) cls += ' is-cur';
      else if (isPick) cls += ' is-pick';
      else if (isSkip) cls += ' is-skip';
      tds += `<td class="${cls}">${val === null ? '·' : val}</td>`;
    }
    body += `<tr>${tds}</tr>`;
  }

  stageEl.innerHTML = `
    <div class="dp-wrap">
      <div class="viz-meta-row">${topPills}</div>
      <div class="dp2d-table-wrap">
        <table class="dp2d-table">
          <thead><tr>${head}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      <div class="dp-formula">${escapeHtml(v.formula || '')}</div>
    </div>
  `;
}

// 8. 贪心区间调度 / 合并区间甘特图
export function renderIntervalsView(stageEl, v) {
  const maxT = v.maxTime || 10;
  const step = maxT > 12 ? 2 : 1;
  let ticks = '';
  for (let t = 0; t <= maxT; t += step) {
    ticks += `<span class="iv-tick" style="left:${(t / maxT) * 100}%">${t}</span>`;
  }

  const rowsHtml = v.items
    .map((it) => {
      const leftPct = (it.s / maxT) * 100;
      const widthPct = ((it.e - it.s) / maxT) * 100;
      return `
        <div class="iv-row">
          <span class="iv-name">${it.id} [${it.s},${it.e}]</span>
          <div class="iv-track">
            <div class="iv-bar status-${it.status}" style="left:${leftPct}%;width:${widthPct}%">
              ${it.id}
            </div>
          </div>
        </div>`;
    })
    .join('');

  const lineHtml =
    v.lastEnd > 0
      ? `<div class="iv-last-end" style="left:${(v.lastEnd / maxT) * 100}%"><span>lastEnd=${v.lastEnd}</span></div>`
      : '';

  stageEl.innerHTML = `
    <div class="iv-wrap">
      <div class="legend-bar">
        <span><i class="dot dot-comparing"></i>当前检查</span>
        <span><i class="dot dot-sorted"></i>贪心选中</span>
        <span><i class="dot dot-swapping"></i>重叠跳过</span>
      </div>
      <div class="iv-chart">
        ${rowsHtml}
        <div class="iv-axis-row">
          <span class="iv-name">时间轴</span>
          <div class="iv-axis">${ticks}${lineHtml}</div>
        </div>
      </div>
    </div>
  `;
}

// 9. 通用决策树视图（适配 LC 78 子集 / LC 39 组合总和等任意树）
export function renderGenericTreeView(stageEl, v, frameAction) {
  const nodes = v.nodes || [];
  const byDepth = new Map();
  let maxDepth = 0;
  for (const n of nodes) {
    if (!byDepth.has(n.depth)) byDepth.set(n.depth, []);
    byDepth.get(n.depth).push(n);
    if (n.depth > maxDepth) maxDepth = n.depth;
  }

  const width = 480;
  const levelH = 56;
  const height = Math.max(150, (maxDepth + 1) * levelH + 18);
  const posMap = {};

  for (const [depth, list] of byDepth.entries()) {
    const count = list.length;
    list.forEach((n, idx) => {
      const w = Math.max(40, Math.min(76, n.label.length * 8.5 + 16));
      posMap[n.id] = {
        ...n,
        w,
        x: ((idx + 0.5) / count) * width,
        y: 24 + depth * levelH,
      };
    });
  }

  const visited = new Set(v.visited || []);
  const doneNodes = new Set(v.doneNodes || []);
  const activeNodes = new Set(v.activeNodes || []);
  const activeEdges = new Set(v.activeEdges || []);

  let svg = '';
  for (const n of nodes) {
    if (n.parent === null || !posMap[n.parent]) continue;
    const p = posMap[n.parent];
    const c = posMap[n.id];
    const key = `${n.parent}->${n.id}`;
    const isBack = v.backEdge === key;
    const isAct = activeEdges.has(key);
    const stroke = isBack
      ? 'var(--comparing)'
      : isAct
        ? frameAction === 'sorted'
          ? 'var(--sorted)'
          : 'var(--primary)'
        : 'var(--border)';
    const dash = isBack ? 'stroke-dasharray="5 3"' : '';
    const op = isBack || isAct ? 1 : visited.has(n.id) ? 0.55 : 0.3;
    svg += `<line x1="${p.x}" y1="${p.y + 11}" x2="${c.x}" y2="${c.y - 11}"
      stroke="${stroke}" stroke-width="${isBack || isAct ? 2.4 : 1.3}" stroke-opacity="${op}" ${dash} />`;
  }

  for (const n of nodes) {
    const p = posMap[n.id];
    const isCur = v.nodeId === n.id;
    const isAct = activeNodes.has(n.id);
    const isDone = doneNodes.has(n.id);

    let fill = 'var(--surface)';
    let stroke = 'var(--border)';
    let textFill = 'var(--text-muted)';
    let op = visited.has(n.id) ? 0.92 : 0.45;

    if (isDone && !isCur) {
      stroke = 'var(--sorted)';
      textFill = 'var(--sorted)';
      op = 1;
    }
    if (isAct && !isCur) {
      stroke = 'var(--primary)';
      textFill = 'var(--primary)';
      op = 1;
    }
    if (isCur) {
      const col =
        frameAction === 'sorted' || frameAction === 'done'
          ? 'var(--sorted)'
          : frameAction === 'swap'
            ? 'var(--swapping)'
            : frameAction === 'compare'
              ? 'var(--comparing)'
              : 'var(--primary)';
      fill = col;
      stroke = col;
      textFill = '#ffffff';
      op = 1;
    }

    svg += `<g opacity="${op}">
      <rect x="${p.x - p.w / 2}" y="${p.y - 11}" width="${p.w}" height="22" rx="10"
        fill="${fill}" stroke="${stroke}" stroke-width="${isCur ? 2 : 1.3}" />
      <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="11.5" font-weight="600"
        fill="${textFill}" font-family="ui-monospace, monospace">${escapeHtml(p.label)}</text>
    </g>`;
  }

  const pathStr = v.path.length ? `[${v.path.join(', ')}]` : '[]';
  const resHtml =
    v.res.length > 0
      ? v.res
          .map((item, idx) => {
            const cls = idx === v.justCollectedIdx ? 'res-pill is-new' : 'res-pill is-done';
            return `<span class="${cls}">${escapeHtml(item)}</span>`;
          })
          .join('')
      : '<span class="viz-muted">尚未收集</span>';

  stageEl.innerHTML = `
    <div class="perm-wrap">
      <svg class="perm-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="回溯决策树">${svg}</svg>
      <div class="perm-status-row">
        <div class="perm-group"><span class="perm-label">当前 path</span><span class="slot-pill filled">${escapeHtml(pathStr)}</span></div>
      </div>
      <div class="perm-res-row"><span class="perm-label">res (${v.res.length}/${v.totalTarget})</span>${resHtml}</div>
    </div>
  `;
}

// 10. 双数组贪心匹配视图（LC 455 分发饼干）
export function renderDualArrayView(stageEl, v) {
  const renderRow = (label, arr, curIdx, matched, skipped, ptrName) => {
    const cells = arr
      .map((val, idx) => {
        let cls = 'arr-box';
        if (matched.includes(idx)) cls += ' is-found';
        else if (skipped && skipped.includes(idx)) cls += ' is-excluded';
        else if (idx === curIdx) cls += ' is-comparing';

        const ptr = idx === curIdx ? `<span class="arr-ptr">${ptrName}</span>` : '';
        return `
          <div class="arr-cell-wrap">
            <div class="${cls}"><span class="arr-val">${val}</span></div>
            <span class="arr-idx">${idx}</span>
            ${ptr}
          </div>`;
      })
      .join('');
    return `
      <div class="dual-row">
        <span class="dual-label">${escapeHtml(label)}</span>
        <div class="dual-cells">${cells}</div>
      </div>`;
  };

  stageEl.innerHTML = `
    <div class="dual-wrap">
      ${renderRow(v.topLabel, v.top, v.curTop, v.matchedTop, null, 'i')}
      ${renderRow(v.bottomLabel, v.bottom, v.curBottom, v.matchedBottom, v.skippedBottom, 'j')}
    </div>
  `;
}

// 11. 股票折线图视图（LC 122 买卖股票 II）
export function renderStockChartView(stageEl, v) {
  const prices = v.prices || [];
  const n = prices.length;
  const maxP = Math.max(...prices, 1);
  const minP = Math.min(...prices, 0);
  const span = Math.max(1, maxP - minP);

  const width = 460;
  const height = 185;
  const padX = 42;
  const padY = 28;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2 - 14;

  const pts = prices.map((p, i) => ({
    x: padX + (n > 1 ? (i / (n - 1)) * innerW : innerW / 2),
    y: padY + innerH - ((p - minP) / span) * innerH,
    p,
    i,
  }));

  const gained = new Set(v.gainedSegs || []);
  let segSvg = '';
  for (let i = 0; i < n - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const isGained = gained.has(i);
    const isCur = v.curSeg === i;
    const diff = b.p - a.p;
    const stroke = isGained
      ? 'var(--sorted)'
      : isCur
        ? 'var(--comparing)'
        : 'var(--border)';
    const sw = isGained || isCur ? 3.2 : 2;
    segSvg += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
      stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" />`;
    if (isGained && diff > 0) {
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 - 10;
      segSvg += `<text x="${mx}" y="${my}" text-anchor="middle" font-size="11.5" font-weight="700"
        fill="var(--sorted)" font-family="ui-monospace, monospace">+${diff}</text>`;
    }
  }

  let nodesSvg = '';
  for (const pt of pts) {
    const isHighlight = v.curSeg === pt.i || v.curSeg + 1 === pt.i;
    nodesSvg += `
      <circle cx="${pt.x}" cy="${pt.y}" r="${isHighlight ? 6 : 4.5}"
        fill="${isHighlight ? 'var(--primary)' : 'var(--surface)'}"
        stroke="${isHighlight ? 'var(--primary)' : 'var(--text-muted)'}" stroke-width="2" />
      <text x="${pt.x}" y="${pt.y - 11}" text-anchor="middle" font-size="12" font-weight="700"
        fill="var(--text)" font-family="ui-monospace, monospace">${pt.p}</text>
      <text x="${pt.x}" y="${height - 6}" text-anchor="middle" font-size="11"
        fill="var(--text-muted)" font-family="ui-monospace, monospace">D${pt.i}</text>`;
  }

  stageEl.innerHTML = `
    <div class="stock-wrap">
      <div class="legend-bar">
        <span><i class="dot dot-sorted"></i>吃下上涨差价</span>
        <span><i class="dot dot-comparing"></i>当前检查波段</span>
      </div>
      <svg class="stock-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="股价折线图">
        ${segSvg}${nodesSvg}
      </svg>
      <div class="dp-formula">累计总利润 = ${v.profit}</div>
    </div>
  `;
}
