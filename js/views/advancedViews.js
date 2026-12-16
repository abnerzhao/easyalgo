// 高级专属可视化视图：KMP 字符串匹配 / LRU 缓存 / 布隆过滤器 / 通用图与字典树 / 二进制位运算

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// 1. KMP 字符串匹配视图
export function renderKmpView(stageEl, v) {
  const txtCells = v.txt
    .split('')
    .map((ch, idx) => {
      let cls = 'kmp-cell';
      if (v.matchedStart >= 0 && idx >= v.matchedStart && idx < v.matchedStart + v.pat.length) {
        cls += ' is-matched';
      } else if (idx === v.i) {
        cls += ' is-cur';
      } else if (idx >= v.offset && idx < v.i) {
        cls += ' is-prefix';
      }
      return `<div class="${cls}"><span>${escapeHtml(ch)}</span><small>${idx}</small></div>`;
    })
    .join('');

  // 模式串前补空格实现与主串精准对齐
  const padCells = Array.from({ length: v.offset }, () => '<div class="kmp-cell is-pad"></div>').join('');
  const patCells = v.pat
    .split('')
    .map((ch, idx) => {
      let cls = 'kmp-cell';
      if (v.matchedStart >= 0) cls += ' is-matched';
      else if (idx === v.j) cls += ' is-cur';
      else if (idx < v.j) cls += ' is-prefix';
      return `<div class="${cls}"><span>${escapeHtml(ch)}</span><small>${idx}</small></div>`;
    })
    .join('');

  const nextCells = v.next
    .map(
      (val, idx) =>
        `<span class="slot-pill ${idx === v.j ? 'filled' : ''}">${v.pat[idx]}:${val}</span>`
    )
    .join('');

  stageEl.innerHTML = `
    <div class="kmp-wrap">
      <div class="kmp-scroll">
        <div class="kmp-row"><span class="kmp-lbl">主串 i</span><div class="kmp-cells">${txtCells}</div></div>
        <div class="kmp-row"><span class="kmp-lbl">模式 j</span><div class="kmp-cells">${padCells}${patCells}</div></div>
      </div>
      <div class="perm-res-row">
        <span class="perm-label">next[]</span>
        ${nextCells}
      </div>
    </div>
  `;
}

// 2. LRU 缓存（HashMap + 双向链表）
export function renderLruView(stageEl, v) {
  const mapItems = v.list.length
    ? v.list
        .map(
          (n) => `
          <div class="hash-entry ${n.key === v.activeKey ? 'is-hit' : ''}">
            <span class="hash-key">key ${n.key}</span>
            <span class="hash-arrow">→</span>
            <span class="hash-val">Node(${n.val})</span>
          </div>`
        )
        .join('')
    : '<span class="viz-muted">HashMap 为空</span>';

  const listNodes = v.list.length
    ? v.list
        .map((n, idx) => {
          const isAct = n.key === v.activeKey;
          const tag = idx === 0 ? '最新 MRU' : idx === v.list.length - 1 ? '最旧 LRU' : '';
          return `
            <div class="lru-node ${isAct ? 'is-active' : ''}">
              <span class="lru-node-key">${n.key} : ${escapeHtml(n.val)}</span>
              ${tag ? `<span class="lru-node-tag">${tag}</span>` : ''}
            </div>
            ${idx < v.list.length - 1 ? '<span class="lru-arrow">⇄</span>' : ''}`;
        })
        .join('')
    : '<span class="viz-muted">双向链表为空</span>';

  const evictedHtml =
    v.evictedKey !== null && v.evictedKey !== undefined
      ? `<div class="dp-formula" style="color:var(--swapping)">已从队尾淘汰最久未使用：key = ${v.evictedKey}</div>`
      : '';

  stageEl.innerHTML = `
    <div class="lru-wrap">
      <div class="hash-table-box">
        <div class="hash-table-title">HashMap（O(1) 定位节点）｜ 容量 ${v.list.length} / ${v.cap}</div>
        <div class="hash-entries">${mapItems}</div>
      </div>
      <div class="lru-list-box">
        <span class="lru-end-lbl">HEAD</span>
        <div class="lru-chain">${listNodes}</div>
        <span class="lru-end-lbl">TAIL</span>
      </div>
      ${evictedHtml}
    </div>
  `;
}

// 3. 布隆过滤器位数组视图
export function renderBloomView(stageEl, v) {
  const posSet = new Set(v.positions || []);
  const bitsHtml = v.bits
    .map((bit, idx) => {
      const hit = posSet.has(idx);
      let cls = 'bloom-bit';
      if (hit && bit === 1) cls += ' is-hit-one';
      else if (hit && bit === 0) cls += ' is-hit-zero';
      else if (bit === 1) cls += ' is-one';
      return `
        <div class="dp-col">
          <div class="${cls}">${bit}</div>
          <span class="dp-idx">${idx}</span>
        </div>`;
    })
    .join('');

  stageEl.innerHTML = `
    <div class="dp-wrap">
      <div class="viz-meta-row">
        <span class="viz-meta-pill">当前词："${escapeHtml(v.word)}"</span>
        <span class="viz-meta-pill">哈希映射位：${v.positions.length ? v.positions.map((p) => `bit[${p}]`).join(' & ') : '—'}</span>
      </div>
      <div class="dp-row">${bitsHtml}</div>
      <div class="dp-formula">${escapeHtml(v.resultText || '')}</div>
    </div>
  `;
}

// 4. 通用图与字典树 SVG 视图（拓扑排序 / Dijkstra / 并查集 / Trie）
export function renderGraphView(stageEl, v) {
  const width = v.width || 470;
  const height = v.height || 220;
  const nodeMap = Object.fromEntries(v.nodes.map((n) => [n.id, n]));
  const activeSet = new Set(v.activeIds || []);
  const doneSet = new Set(v.doneIds || []);
  const r = 19;

  const defs = `
    <defs>
      <marker id="g-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
      </marker>
    </defs>`;

  let edgesSvg = '';
  for (const e of v.edges) {
    const a = nodeMap[e.from];
    const b = nodeMap[e.to];
    if (!a || !b) continue;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    const x1 = a.x + ux * r;
    const y1 = a.y + uy * r;
    const x2 = b.x - ux * (e.directed ? r + 4 : r);
    const y2 = b.y - uy * (e.directed ? r + 4 : r);

    edgesSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
      stroke="var(--text-muted)" stroke-width="1.8" stroke-opacity="0.7" ${e.directed ? 'marker-end="url(#g-arrow)"' : ''} />`;

    if (e.weight !== undefined) {
      const mx = (a.x + b.x) / 2 - uy * 11;
      const my = (a.y + b.y) / 2 + ux * 11;
      edgesSvg += `
        <rect x="${(mx - 10).toFixed(1)}" y="${(my - 9).toFixed(1)}" width="20" height="16" rx="4" fill="var(--surface)" />
        <text x="${mx.toFixed(1)}" y="${(my + 3).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700"
          fill="var(--comparing)" font-family="ui-monospace, monospace">${e.weight}</text>`;
    }
  }

  let nodesSvg = '';
  for (const n of v.nodes) {
    const isAct = activeSet.has(n.id);
    const isDone = doneSet.has(n.id);
    const fill = isAct ? 'var(--primary)' : isDone ? 'var(--sorted-soft)' : 'var(--surface)';
    const stroke = isAct ? 'var(--primary)' : isDone ? 'var(--sorted)' : 'var(--border)';
    const fg = isAct ? '#ffffff' : isDone ? 'var(--sorted)' : 'var(--text)';
    nodesSvg += `
      <circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2" />
      <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="12" font-weight="700"
        fill="${fg}" font-family="ui-monospace, monospace">${escapeHtml(n.label)}</text>`;
  }

  const statusHtml = (v.statusList || [])
    .map((line) => `<div class="dp-formula">${escapeHtml(line)}</div>`)
    .join('');

  stageEl.innerHTML = `
    <div class="graph-wrap">
      <svg class="graph-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="图算法演示">
        ${defs}${edgesSvg}${nodesSvg}
      </svg>
      <div class="graph-status-list">${statusHtml}</div>
    </div>
  `;
}

// 5. 二进制位运算视图（8 位逐位对比）
export function renderBitOpsView(stageEl, v) {
  const rowsHtml = v.rows
    .map((row) => {
      const cells = row.bits
        .split('')
        .map((b) => `<span class="bit-cell ${b === '1' ? 'is-one' : ''} role-${row.role}">${b}</span>`)
        .join('');
      return `
        <div class="bitops-row ${row.role === 'result' ? 'is-result-row' : ''}">
          <span class="bitops-lbl">${escapeHtml(row.label)}</span>
          <div class="bitops-cells">${cells}</div>
        </div>`;
    })
    .join('');

  stageEl.innerHTML = `
    <div class="bitops-wrap">
      <div class="bitops-board">${rowsHtml}</div>
      <div class="dp-formula">${escapeHtml(v.note || '')}</div>
    </div>
  `;
}

// 6. 红黑树 SVG 视图（红/黑实心节点 + 双红冲突警示环）
export function renderRbTreeView(stageEl, v) {
  const width = 460;
  const height = 210;
  const r = 20;
  const nodeMap = Object.fromEntries(v.nodes.map((n) => [n.id, n]));
  const conflictSet = new Set(v.conflictIds || []);
  const activeSet = new Set(v.activeIds || []);

  let edgesSvg = '';
  for (const e of v.edges) {
    const a = nodeMap[e.from];
    const b = nodeMap[e.to];
    if (!a || !b) continue;
    const isConflictEdge = conflictSet.has(e.from) && conflictSet.has(e.to);
    edgesSvg += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
      stroke="${isConflictEdge ? '#ef4444' : 'var(--border)'}"
      stroke-width="${isConflictEdge ? 2.8 : 2}"
      ${isConflictEdge ? 'stroke-dasharray="5 3"' : ''} />`;
  }

  let nodesSvg = '';
  for (const n of v.nodes) {
    const isRed = n.color === 'R';
    const isConflict = conflictSet.has(n.id);
    const isAct = activeSet.has(n.id);
    const fill = isRed ? '#e11d48' : '#1e293b';
    const stroke = isConflict ? '#f59e0b' : isAct ? 'var(--primary)' : isRed ? '#fb7185' : '#475569';

    if (isConflict) {
      nodesSvg += `<circle cx="${n.x}" cy="${n.y}" r="${r + 6}" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" />`;
    }
    nodesSvg += `
      <circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isAct || isConflict ? 2.8 : 2}" />
      <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="13" font-weight="700"
        fill="#ffffff" font-family="ui-monospace, monospace">${n.val}</text>`;
  }

  stageEl.innerHTML = `
    <div class="graph-wrap">
      <div class="legend-bar">
        <span><i class="dot" style="background:#1e293b"></i>黑节点</span>
        <span><i class="dot" style="background:#e11d48"></i>红节点</span>
        <span><i class="dot dot-comparing"></i>双红冲突</span>
      </div>
      <svg class="graph-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="红黑树演示">
        ${edgesSvg}${nodesSvg}
      </svg>
      <div class="dp-formula">${escapeHtml(v.ruleHint || '')}</div>
    </div>
  `;
}

// 7. B+ 树专属视图（上层索引节点 + 底层叶子双向链表）
export function renderBPlusTreeView(stageEl, v) {
  const hasRoot = v.rootKeys && v.rootKeys.length > 0;
  const rootHtml = hasRoot
    ? `
      <div class="bp-level">
        <span class="bp-level-tag">索引层 (非叶)</span>
        <div class="bp-node bp-index-node">
          ${v.rootKeys.map((k) => `<span class="bp-key">${k}</span>`).join('')}
        </div>
      </div>
      <div class="bp-connectors" aria-hidden="true">
        ${v.leaves.map(() => '<span class="bp-down-arrow">↓</span>').join('')}
      </div>`
    : '';

  const leavesHtml = v.leaves
    .map((leaf, idx) => {
      const hitSet = new Set(leaf.rangeHit || []);
      const keysHtml = leaf.keys
        .map((k) => `<span class="bp-key ${hitSet.has(k) ? 'is-range-hit' : ''}">${k}</span>`)
        .join('');
      const cls = leaf.active ? 'bp-node bp-leaf-node is-active' : 'bp-node bp-leaf-node';
      return `
        <div class="${cls}">${keysHtml}</div>
        ${idx < v.leaves.length - 1 ? '<span class="bp-leaf-link">⇄</span>' : ''}`;
    })
    .join('');

  const scanHtml =
    v.scanKeys && v.scanKeys.length > 0
      ? `<div class="perm-res-row"><span class="perm-label">范围查询命中</span>${v.scanKeys.map((k) => `<span class="res-pill is-done">${k}</span>`).join('')}</div>`
      : '';

  stageEl.innerHTML = `
    <div class="bp-wrap">
      ${rootHtml}
      <div class="bp-level">
        <span class="bp-level-tag">数据层 (叶子链表)</span>
        <div class="bp-leaves-row">${leavesHtml}</div>
      </div>
      ${scanHtml}
      <div class="dp-formula">${escapeHtml(v.phaseText || '')}</div>
    </div>
  `;
}

// 8. 跳表（SkipList）三层对齐索引网格视图
export function renderSkipListView(stageEl, v) {
  const vals = v.values || [];
  const visitedSet = new Set((v.visited || []).map(([lv, val]) => `${lv}:${val}`));
  const curKey = v.cur ? `${v.cur[0]}:${v.cur[1]}` : '';

  const rowsHtml = v.levels
    .map((lv, lvIdx) => {
      const present = new Set(lv.nodes);
      const cols = vals
        .map((val) => {
          const key = `${lvIdx}:${val}`;
          const isCur = key === curKey;
          const isVis = visitedSet.has(key);
          if (present.has(val)) {
            let cls = 'sl-node';
            if (isCur && v.found) cls += ' is-found';
            else if (isCur) cls += ' is-cur';
            else if (isVis) cls += ' is-visited';
            return `<div class="sl-cell"><span class="${cls}">${val}</span></div>`;
          }
          return '<div class="sl-cell"><span class="sl-wire"></span></div>';
        })
        .join('');
      return `
        <div class="sl-row">
          <span class="sl-level-lbl">${escapeHtml(lv.name)}</span>
          <div class="sl-track">${cols}</div>
        </div>`;
    })
    .join('');

  stageEl.innerHTML = `
    <div class="sl-wrap">
      <div class="viz-meta-row">
        <span class="viz-meta-pill">查找目标 target = ${v.target}</span>
        <span class="viz-meta-pill">蓝=当前所在 ｜ 绿=已走轨迹/命中</span>
      </div>
      <div class="sl-board">${rowsHtml}</div>
    </div>
  `;
}
