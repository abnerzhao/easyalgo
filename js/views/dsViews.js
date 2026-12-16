// 数据结构专属可视化视图：Big-O 曲线 / 盛水容器 / 链表 / 栈与队列 / 哈希表 / 二叉树

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function fmtNum(v) {
  if (v >= 1e8) return `${(v / 1e8).toFixed(1)}亿`;
  if (v >= 1e4) return `${(v / 1e4).toFixed(1)}万`;
  return String(v);
}

// 1. Big-O 复杂度增长对比视图
export function renderBigOView(stageEl, v) {
  // 对数缩放高度（避免 O(2^32) 把其他曲线压扁成 0），同时标注真实精确操作数
  const maxLog = Math.log10(Math.pow(2, 32) + 1);
  const barsHtml = v.metrics
    .map((m) => {
      const pct = Math.max(8, (Math.log10(m.val + 1) / maxLog) * 100);
      return `
        <div class="bigo-col">
          <span class="bigo-val" style="color:${m.color}">${fmtNum(m.val)}</span>
          <div class="bigo-track">
            <div class="bigo-bar" style="height:${pct.toFixed(1)}%;background:${m.color}"></div>
          </div>
          <span class="bigo-label">${escapeHtml(m.label)}</span>
        </div>`;
    })
    .join('');

  stageEl.innerHTML = `
    <div class="bigo-wrap">
      <div class="viz-meta-row">
        <span class="viz-meta-pill">当前输入规模 n = ${v.n}</span>
        <span class="viz-meta-pill">柱高采用对数刻度，上方为真实操作次数</span>
      </div>
      <div class="bigo-chart">${barsHtml}</div>
    </div>
  `;
}

// 2. LC 11 盛最多水的容器（隔板 + 蓝色半透明水面）
export function renderWaterContainerView(stageEl, v) {
  const hs = v.heights;
  const maxH = Math.max(...hs, 1);
  const waterH = Math.min(hs[v.left], hs[v.right]);
  const waterPct = (waterH / maxH) * 100;

  const colsHtml = hs
    .map((h, i) => {
      const pct = (h / maxH) * 100;
      const isL = i === v.left;
      const isR = i === v.right;
      const inWater = i > v.left && i < v.right;
      const barCls = isL || isR ? 'water-bar is-edge' : 'water-bar';
      const ptr = isL ? '<span class="bar-pointer">L</span>' : isR ? '<span class="bar-pointer">R</span>' : '';
      const fillHtml = inWater || isL || isR
        ? `<div class="water-fill ${isL ? 'water-left' : isR ? 'water-right' : ''}" style="height:${waterPct.toFixed(1)}%"></div>`
        : '';

      return `
        <div class="water-col">
          <span class="bar-val">${h}</span>
          <div class="water-slot">
            ${fillHtml}
            <div class="${barCls}" style="height:${pct.toFixed(1)}%"></div>
          </div>
          <span class="bar-idx">${i}</span>
          ${ptr}
        </div>`;
    })
    .join('');

  stageEl.innerHTML = `
    <div class="water-wrap">
      <div class="viz-meta-row">
        <span class="viz-meta-pill">当前水位 = min(${hs[v.left]}, ${hs[v.right]}) = ${waterH}</span>
        <span class="viz-meta-pill">当前面积 = ${v.curArea}</span>
        <span class="viz-meta-pill">历史最大 = ${v.bestArea}</span>
      </div>
      <div class="water-stage">${colsHtml}</div>
    </div>
  `;
}

// 3. 链表 SVG 专属视图（支持 single 反转 / cycle 带环 / merge 双链表合并）
export function renderLinkedListView(stageEl, v) {
  if (v.mode === 'merge') {
    const renderRow = (label, list, ptrIdx, colorCls) => {
      const nodes = list
        .map((val, i) => {
          const isCur = i === ptrIdx;
          const isDone = i < ptrIdx;
          const cls = isDone ? 'll-box is-done' : isCur ? `ll-box ${colorCls}` : 'll-box';
          return `
            <div class="ll-node-wrap">
              <div class="${cls}">${val}</div>
              ${isCur ? `<span class="ll-ptr">${label}</span>` : ''}
            </div>
            ${i < list.length - 1 ? '<span class="ll-arrow">→</span>' : ''}`;
        })
        .join('');
      return `
        <div class="ll-merge-row">
          <span class="dual-label">${label}</span>
          <div class="ll-chain">${nodes}<span class="ll-null">→ null</span></div>
        </div>`;
    };

    const mergedNodes = v.merged.length
      ? v.merged
          .map((val, i) => `<div class="ll-box is-merged">${val}</div>${i < v.merged.length - 1 ? '<span class="ll-arrow">→</span>' : ''}`)
          .join('')
      : '<span class="viz-muted">等待串接...</span>';

    stageEl.innerHTML = `
      <div class="ll-merge-wrap">
        ${renderRow('L1', v.list1, v.p1, 'is-active')}
        ${renderRow('L2', v.list2, v.p2, 'is-comparing')}
        <div class="ll-merge-row ll-merge-result">
          <span class="dual-label">dummy →</span>
          <div class="ll-chain">${mergedNodes}</div>
        </div>
      </div>
    `;
    return;
  }

  // single 或 cycle 使用精细 SVG 绘制节点与方向箭头
  const nodes = v.nodes;
  const n = nodes.length;
  const width = 480;
  const height = v.mode === 'cycle' ? 168 : 126;
  const nodeW = 46;
  const nodeH = 34;
  const gap = (width - 56 - n * nodeW) / Math.max(1, n - 1);
  const cy = 54;

  const xs = nodes.map((_, i) => 28 + i * (nodeW + gap) + nodeW / 2);
  const doneSet = new Set(v.doneIndices || []);

  let defs = `
    <defs>
      <marker id="arrow-def" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
      </marker>
      <marker id="arrow-rev" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--sorted)" />
      </marker>
      <marker id="arrow-cyc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--pivot)" />
      </marker>
    </defs>`;

  let edgesSvg = '';
  for (let i = 0; i < n - 1; i++) {
    const dir = v.mode === 'cycle' ? 'right' : v.edgeDirs[i];
    if (dir === 'none') continue;
    const x1 = xs[i] + nodeW / 2 + 2;
    const x2 = xs[i + 1] - nodeW / 2 - 4;
    if (dir === 'right') {
      edgesSvg += `<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arrow-def)" />`;
    } else if (dir === 'left') {
      edgesSvg += `<line x1="${x2}" y1="${cy}" x2="${x1}" y2="${cy}" stroke="var(--sorted)" stroke-width="2.4" marker-end="url(#arrow-rev)" />`;
    }
  }

  // 环形链表回指弧线
  if (v.mode === 'cycle' && typeof v.cycleTo === 'number') {
    const startX = xs[n - 1];
    const endX = xs[v.cycleTo];
    const startY = cy + nodeH / 2 + 2;
    const arcY = cy + 84;
    edgesSvg += `<path d="M ${startX} ${startY} C ${startX} ${arcY}, ${endX} ${arcY}, ${endX} ${startY + 4}"
      fill="none" stroke="var(--pivot)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrow-cyc)" />`;
    edgesSvg += `<text x="${(startX + endX) / 2}" y="${arcY - 4}" text-anchor="middle" font-size="11"
      fill="var(--pivot)" font-family="ui-monospace, monospace">环入口：指向节点 ${nodes[v.cycleTo]}</text>`;
  }

  let nodesSvg = '';
  for (let i = 0; i < n; i++) {
    const x = xs[i];
    const isAct = i === v.activeIdx;
    const isDone = doneSet.has(i);
    const fill = isAct ? 'var(--primary)' : isDone ? 'var(--sorted-soft)' : 'var(--surface)';
    const stroke = isAct ? 'var(--primary)' : isDone ? 'var(--sorted)' : 'var(--border)';
    const fg = isAct ? '#ffffff' : isDone ? 'var(--sorted)' : 'var(--text)';
    const ptr = v.pointers && v.pointers[i];

    nodesSvg += `
      <rect x="${x - nodeW / 2}" y="${cy - nodeH / 2}" width="${nodeW}" height="${nodeH}" rx="9"
        fill="${fill}" stroke="${stroke}" stroke-width="2" />
      <text x="${x}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="700"
        fill="${fg}" font-family="ui-monospace, monospace">${nodes[i]}</text>`;

    if (ptr) {
      nodesSvg += `
        <rect x="${x - 28}" y="${cy - nodeH / 2 - 26}" width="56" height="18" rx="5" fill="var(--primary)" />
        <text x="${x}" y="${cy - nodeH / 2 - 13}" text-anchor="middle" font-size="10.5" font-weight="700"
          fill="#ffffff" font-family="ui-monospace, monospace">${escapeHtml(ptr)}</text>`;
    }
  }

  const footerHtml = v.resultOrder
    ? `<div class="dp-formula">反转后新链表：${v.resultOrder.join(' → ')} → null</div>`
    : '';

  stageEl.innerHTML = `
    <div class="ll-svg-wrap">
      <svg class="ll-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="链表结构演示">
        ${defs}${edgesSvg}${nodesSvg}
      </svg>
      ${footerHtml}
    </div>
  `;
}

// 4. 栈与队列专属视图（单栈 / 双栈模拟队列 / 单调栈）
export function renderStackQueueView(stageEl, v) {
  if (v.mode === 'dual-stack') {
    const renderCol = (title, items, accent) => {
      const cells = items.length
        ? [...items]
            .reverse()
            .map((x, idx) => `<div class="stack-item ${idx === 0 ? accent : ''}">${x}</div>`)
            .join('')
        : '<div class="stack-empty">空</div>';
      return `
        <div class="stack-box-wrap">
          <div class="stack-title">${escapeHtml(title)}</div>
          <div class="stack-bucket">${cells}</div>
        </div>`;
    };

    const outHtml = v.output.length
      ? v.output.map((x) => `<span class="res-pill is-done">${x}</span>`).join('')
      : '<span class="viz-muted">尚未出队</span>';

    stageEl.innerHTML = `
      <div class="sq-dual-wrap">
        <div class="sq-stacks-row">
          ${renderCol(v.leftTitle || '输入栈 inStack', v.inStack, 'is-top-in')}
          <span class="sq-arrow">⇄</span>
          ${renderCol(v.rightTitle || '输出栈 outStack', v.outStack, 'is-top-out')}
        </div>
        <div class="perm-res-row"><span class="perm-label">${escapeHtml(v.outputLabel || '已出队序列')}</span>${outHtml}</div>
      </div>
    `;
    return;
  }

  // single-stack 或 mono-stack
  const inputCells = v.input
    .map((val, i) => {
      let cls = 'arr-box sq-input-box';
      if (i === v.curIdx) cls += ' is-comparing';
      else if (i < v.curIdx) cls += ' is-excluded';
      return `
        <div class="arr-cell-wrap">
          <div class="${cls}">${escapeHtml(val)}</div>
          <span class="arr-idx">${i}</span>
        </div>`;
    })
    .join('');

  const stackCells = v.stack.length
    ? [...v.stack]
        .reverse()
        .map((x, idx) => `<div class="stack-item ${idx === 0 ? 'is-top-in' : ''}">${escapeHtml(x)}</div>`)
        .join('')
    : '<div class="stack-empty">栈空</div>';

  const resultHtml = v.result
    ? `<div class="sq-res-row">
        <span class="perm-label">ans[]</span>
        ${v.result.map((x) => `<span class="slot-pill ${x > 0 ? 'filled' : ''}">${x}</span>`).join('')}
      </div>`
    : '';

  stageEl.innerHTML = `
    <div class="sq-main-wrap">
      <div class="sq-left">
        <div class="arr-row">${inputCells}</div>
        ${resultHtml}
      </div>
      <div class="stack-box-wrap">
        <div class="stack-title">${escapeHtml(v.stackName)}</div>
        <div class="stack-bucket">${stackCells}</div>
      </div>
    </div>
  `;
}

// 5. 哈希表专属视图（数组扫描 + HashMap / HashSet 实时桶表）
export function renderHashMapView(stageEl, v) {
  const pairSet = new Set(v.foundPair || []);
  const inputCells = v.input
    .map((val, i) => {
      let cls = 'arr-box hash-input-box';
      if (pairSet.has(i)) cls += ' is-found';
      else if (i === v.curIdx) cls += ' is-comparing';
      else if (v.curIdx >= 0 && i < v.curIdx) cls += ' is-active-range';
      return `
        <div class="arr-cell-wrap">
          <div class="${cls}">${escapeHtml(val)}</div>
          <span class="arr-idx">${i}</span>
        </div>`;
    })
    .join('');

  const entriesHtml = v.entries.length
    ? v.entries
        .map(
          (e) => `
          <div class="hash-entry ${e.hit ? 'is-hit' : ''}">
            <span class="hash-key">${escapeHtml(e.key)}</span>
            <span class="hash-arrow">→</span>
            <span class="hash-val">${escapeHtml(e.val)}</span>
          </div>`
        )
        .join('')
    : '<div class="viz-muted">哈希表当前为空</div>';

  stageEl.innerHTML = `
    <div class="hash-wrap">
      <div class="arr-row">${inputCells}</div>
      <div class="hash-table-box">
        <div class="hash-table-title">${escapeHtml(v.title)}</div>
        <div class="hash-entries">${entriesHtml}</div>
      </div>
    </div>
  `;
}

// 6. 二叉树 SVG 专属视图（层序遍历 / 翻转 / 最大深度）
export function renderBinaryTreeView(stageEl, v) {
  const nodes = v.nodes || [];
  const n = nodes.length;
  const levels = Math.floor(Math.log2(Math.max(1, n))) + 1;
  const width = 460;
  const levelH = 60;
  const height = Math.max(140, levels * levelH + 24);
  const r = 19;

  const coords = {};
  for (let i = 0; i < n; i++) {
    if (nodes[i] === null || nodes[i] === undefined) continue;
    const lv = Math.floor(Math.log2(i + 1));
    const pos = i - ((1 << lv) - 1);
    const slots = 1 << lv;
    coords[i] = {
      x: ((pos + 0.5) / slots) * width,
      y: 28 + lv * levelH,
    };
  }

  let edgesSvg = '';
  for (let i = 1; i < n; i++) {
    if (!coords[i]) continue;
    const p = Math.floor((i - 1) / 2);
    if (!coords[p]) continue;
    edgesSvg += `<line x1="${coords[p].x}" y1="${coords[p].y}" x2="${coords[i].x}" y2="${coords[i].y}"
      stroke="var(--border)" stroke-width="1.8" />`;
  }

  const doneSet = new Set(v.doneIndices || []);
  const swapSet = new Set(v.swapIndices || []);
  const badges = v.nodeBadges || {};

  let nodesSvg = '';
  for (let i = 0; i < n; i++) {
    if (!coords[i]) continue;
    const { x, y } = coords[i];
    const isAct = i === v.activeIdx;
    const isSwap = swapSet.has(i);
    const isDone = doneSet.has(i);

    let fill = 'var(--surface)';
    let stroke = 'var(--border)';
    let fg = 'var(--text)';

    if (isDone) {
      fill = 'var(--sorted-soft)';
      stroke = 'var(--sorted)';
      fg = 'var(--sorted)';
    }
    if (isSwap) {
      fill = 'var(--comparing-soft)';
      stroke = 'var(--comparing)';
      fg = 'var(--text)';
    }
    if (isAct) {
      fill = 'var(--primary)';
      stroke = 'var(--primary)';
      fg = '#ffffff';
    }

    nodesSvg += `
      <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2" />
      <text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700"
        fill="${fg}" font-family="ui-monospace, monospace">${nodes[i]}</text>`;

    if (badges[i]) {
      nodesSvg += `
        <text x="${x + r + 5}" y="${y - 6}" text-anchor="start" font-size="11" font-weight="700"
          fill="var(--sorted)" font-family="ui-monospace, monospace">${escapeHtml(badges[i])}</text>`;
    }
  }

  stageEl.innerHTML = `
    <div class="btree-wrap">
      <svg class="btree-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="二叉树演示">
        ${edgesSvg}${nodesSvg}
      </svg>
      <div class="viz-info-bar">${escapeHtml(v.info || '')}</div>
    </div>
  `;
}
