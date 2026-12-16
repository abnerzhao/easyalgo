// 排序算法专属渲染器：柱状图 + 堆树 / 归并 temp / 计数桶 / 基数 0-9 桶 / 希尔分组

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderSortView(stageEl, auxEl, frame, minVal, maxVal, flipInfo = null) {
  const arr = frame.array;
  const h = frame.highlights;
  const span = Math.max(1, maxVal - minVal);
  const toPercent = (v) => {
    if (maxVal === minVal) return 60;
    return 18 + ((v - minVal) / span) * 82;
  };

  let pivotLineHtml = '';
  if (frame.pivotValue !== null && frame.pivotValue !== undefined) {
    const pct = toPercent(frame.pivotValue);
    const bottomPx = 36 + (pct / 100) * 160;
    pivotLineHtml = `
      <div class="pivot-line" style="bottom:${bottomPx.toFixed(1)}px">
        <span class="pivot-line-label">pivot = ${frame.pivotValue}</span>
      </div>`;
  }

  const getStateClass = (idx) => {
    if (h.swapping.includes(idx)) return 'state-swapping';
    if (h.comparing.includes(idx)) return 'state-comparing';
    if (h.pivot.includes(idx)) return 'state-pivot';
    if (h.active.includes(idx)) return 'state-active';
    if (h.group.includes(idx)) return 'state-group';
    if (h.sorted.includes(idx)) return 'state-sorted';
    return '';
  };

  const barsHtml = arr
    .map((val, idx) => {
      const pct = toPercent(val);
      const stateCls = getStateClass(idx);
      const inRange =
        frame.range && idx >= frame.range[0] && idx <= frame.range[1] ? 'in-range' : '';
      const pointer =
        frame.pointers && frame.pointers[idx]
          ? `<span class="bar-pointer">${escapeHtml(frame.pointers[idx])}</span>`
          : '';

      return `
        <div class="bar-col ${inRange}">
          <span class="bar-val">${val}</span>
          <div class="bar-rect ${stateCls}" style="height:${pct.toFixed(1)}%"></div>
          <span class="bar-idx">${idx}</span>
          ${pointer}
        </div>`;
    })
    .join('');

  const rangeText = frame.range
    ? `当前活跃子区间：[${frame.range[0]} .. ${frame.range[1]}]`
    : '';

  stageEl.innerHTML = `
    <div class="legend-bar">
      <span><i class="dot dot-default"></i>未排序</span>
      <span><i class="dot dot-comparing"></i>比较中</span>
      <span><i class="dot dot-swapping"></i>交换/写入</span>
      <span><i class="dot dot-pivot"></i>基准/极值</span>
      <span><i class="dot dot-group"></i>当前组/区间</span>
      <span><i class="dot dot-sorted"></i>已就位</span>
    </div>
    <div class="bars-stage">${pivotLineHtml}${barsHtml}</div>
    <div class="range-indicator">${escapeHtml(rangeText)}</div>
  `;

  // FLIP 真实交叉位移动画（两根交换柱子以 translateX 丝滑交叉滑过）
  if (flipInfo && Array.isArray(flipInfo.pair) && flipInfo.pair.length === 2) {
    const [a, b] = flipInfo.pair;
    const cols = stageEl.querySelectorAll('.bars-stage .bar-col');
    const elA = cols[a];
    const elB = cols[b];
    if (elA && elB && a !== b) {
      const dx = elB.getBoundingClientRect().left - elA.getBoundingClientRect().left;
      if (Math.abs(dx) > 1) {
        const dur = flipInfo.duration || 280;
        elA.style.transition = 'none';
        elB.style.transition = 'none';
        elA.style.transform = `translateX(${dx}px)`;
        elB.style.transform = `translateX(${-dx}px)`;
        elA.style.zIndex = '5';
        elB.style.zIndex = '4';
        void elA.offsetWidth; // 强制回流锁定起始位置
        elA.style.transition = `transform ${dur}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        elB.style.transition = `transform ${dur}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        elA.style.transform = 'translateX(0)';
        elB.style.transform = 'translateX(0)';
      }
    }
  }

  renderSortAux(auxEl, frame);
}

function renderSortAux(auxEl, frame) {
  const aux = frame.aux;
  if (!aux) {
    auxEl.classList.add('hidden');
    auxEl.innerHTML = '';
    return;
  }
  auxEl.classList.remove('hidden');

  if (aux.type === 'shell') {
    const groupText =
      aux.groupIndices && aux.groupIndices.length > 0
        ? aux.groupIndices.map((i) => `[${i}]`).join(' · ')
        : '准备按步长分组';
    auxEl.innerHTML = `
      <div class="aux-header">
        <span>🪜 希尔分组视角</span>
        <span class="mono">步长 gap = ${aux.gap}</span>
      </div>
      <div class="shell-info">
        <span class="shell-pill">gap = ${aux.gap}</span>
        <span>当前同组下标：</span>
        <span class="shell-pill">${groupText}</span>
      </div>`;
    return;
  }

  if (aux.type === 'merge') {
    const [l, m, r] = aux.range;
    const cells = aux.temp
      .map((val, i) => {
        const filled = val !== null;
        const just = i === aux.writeIdx;
        const cls = just
          ? 'temp-cell filled just-written'
          : filled
            ? 'temp-cell filled'
            : 'temp-cell';
        return `
          <div class="${cls}">
            ${filled ? val : '·'}
            <span class="temp-cell-idx">temp[${i}]</span>
          </div>`;
      })
      .join('');
    auxEl.innerHTML = `
      <div class="aux-header">
        <span>🧩 临时合并数组 temp[]</span>
        <span class="mono">左 [${l}..${m}] + 右 [${m + 1}..${r}]</span>
      </div>
      <div class="temp-row">${cells}</div>`;
    return;
  }

  if (aux.type === 'count') {
    const cells = aux.counts
      .map((cnt, i) => {
        const val = aux.min + i;
        const active = i === aux.activeBucket ? 'active' : '';
        return `
          <div class="count-cell ${active}">
            <div class="count-val">${cnt}</div>
            <div class="count-key">值=${val}</div>
          </div>`;
      })
      .join('');
    auxEl.innerHTML = `
      <div class="aux-header">
        <span>🧮 计数桶 count[]（上为出现次数，下为对应数值）</span>
        <span class="mono">范围 [${aux.min}..${aux.min + aux.counts.length - 1}]</span>
      </div>
      <div class="count-grid">${cells}</div>`;
    return;
  }

  if (aux.type === 'radix') {
    const digitPosFromRight = Math.round(Math.log10(aux.exp));
    const formatNum = (num) => {
      const s = String(num);
      const targetIdx = s.length - 1 - digitPosFromRight;
      if (targetIdx < 0) return escapeHtml(s);
      return (
        escapeHtml(s.slice(0, targetIdx)) +
        `<span class="radix-digit-hl">${escapeHtml(s[targetIdx])}</span>` +
        escapeHtml(s.slice(targetIdx + 1))
      );
    };

    const bucketsHtml = aux.buckets
      .map((list, d) => {
        const active = d === aux.activeBucket ? 'active' : '';
        const items = list.map((num) => `<span class="radix-item">${formatNum(num)}</span>`).join('');
        return `
          <div class="radix-bucket ${active}">
            <div class="radix-bucket-head">${d}</div>
            ${items}
          </div>`;
      })
      .join('');

    auxEl.innerHTML = `
      <div class="aux-header">
        <span>📮 0~9 数位桶（当前按【${escapeHtml(aux.digitName)}】分拣）</span>
        <span class="mono">exp = ${aux.exp}</span>
      </div>
      <div class="radix-grid">${bucketsHtml}</div>`;
    return;
  }

  if (aux.type === 'heap') {
    const arr = frame.array;
    const n = arr.length;
    const levels = Math.floor(Math.log2(Math.max(1, n))) + 1;
    const width = 560;
    const levelHeight = 54;
    const height = Math.max(120, levels * levelHeight + 22);
    const radius = 17;

    const coords = [];
    for (let i = 0; i < n; i++) {
      const level = Math.floor(Math.log2(i + 1));
      const posInLevel = i - ((1 << level) - 1);
      const slots = 1 << level;
      coords.push({
        x: ((posInLevel + 0.5) / slots) * width,
        y: 24 + level * levelHeight,
      });
    }

    let edgesSvg = '';
    for (let i = 1; i < n; i++) {
      const parent = Math.floor((i - 1) / 2);
      const inHeap = i < aux.heapSize;
      const isSwapping = aux.swapping.includes(i) && aux.swapping.includes(parent);
      const isComparing = aux.comparing.includes(i) && aux.comparing.includes(parent);
      const stroke = isSwapping
        ? 'var(--swapping)'
        : isComparing
          ? 'var(--comparing)'
          : 'var(--border)';
      edgesSvg += `<line x1="${coords[parent].x}" y1="${coords[parent].y}" x2="${coords[i].x}" y2="${coords[i].y}"
        stroke="${stroke}" stroke-width="${isSwapping || isComparing ? 2.5 : 1.5}" stroke-opacity="${inHeap ? 1 : 0.3}" />`;
    }

    let nodesSvg = '';
    for (let i = 0; i < n; i++) {
      const { x, y } = coords[i];
      const inHeap = i < aux.heapSize;
      const isSwapping = aux.swapping.includes(i);
      const isComparing = aux.comparing.includes(i);

      let fill = 'var(--surface)';
      let stroke = 'var(--primary)';
      let textColor = 'var(--text)';
      let opacity = 1;

      if (!inHeap) {
        fill = 'var(--sorted-soft)';
        stroke = 'var(--sorted)';
        textColor = 'var(--sorted)';
        opacity = 0.72;
      }
      if (isComparing) {
        fill = 'var(--comparing-soft)';
        stroke = 'var(--comparing)';
        textColor = 'var(--text)';
        opacity = 1;
      }
      if (isSwapping) {
        fill = 'var(--swapping-soft)';
        stroke = 'var(--swapping)';
        textColor = 'var(--text)';
        opacity = 1;
      }

      nodesSvg += `
        <g opacity="${opacity}">
          <circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="2" />
          <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12" font-weight="700"
            fill="${textColor}" font-family="ui-monospace, monospace">${arr[i]}</text>
          <text x="${x + radius + 5}" y="${y - 8}" text-anchor="start" font-size="10.5"
            fill="var(--text-muted)" font-family="ui-monospace, monospace">${i}</text>
        </g>`;
    }

    auxEl.innerHTML = `
      <div class="aux-header">
        <span>🏆 大顶堆二叉树视角（右上角为下标，淡绿节点已移出堆）</span>
        <span class="mono">有效堆大小 = ${aux.heapSize}</span>
      </div>
      <div class="heap-svg-wrap">
        <svg class="heap-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="大顶堆二叉树">
          ${edgesSvg}${nodesSvg}
        </svg>
      </div>`;
  }
}
