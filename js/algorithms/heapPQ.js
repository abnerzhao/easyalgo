// 堆与优先队列：Top-K 小顶堆 (LC 215)、数据流的中位数-对顶堆 (LC 295)

// ============================================================
// 1. Top-K 问题（容量为 K 的小顶堆）
// ============================================================
const topkJava = [
  'int findKthLargest(int[] nums, int k) {',
  '    PriorityQueue<Integer> pq = new PriorityQueue<>(); // 小顶堆',
  '    for (int num : nums) {',
  '        pq.offer(num);              // 入堆',
  '        if (pq.size() > k) pq.poll(); // 超过 K 个，踢掉堆顶最小值！',
  '    }',
  '    return pq.peek(); // 剩下的 K 个就是最大 K 个，堆顶即第 K 大！',
  '}',
].join('\n');

const topkPython = [
  'def find_kth_largest(nums, k):',
  '    pq = []  # Python heapq 默认就是小顶堆',
  '    for num in nums:',
  '        heapq.heappush(pq, num)',
  '        if len(pq) > k: heapq.heappop(pq)  # 超过 K 个踢掉最小值',
  '    return pq[0]  # 堆顶即第 K 大！',
].join('\n');

const topkGo = [
  'func findKthLargest(nums []int, k int) int {',
  '    h := &MinHeap{} // 容量为 k 的小顶堆',
  '    for _, num := range nums {',
  '        heap.Push(h, num)',
  '        if h.Len() > k { heap.Pop(h) } // 踢掉堆顶最小值',
  '    }',
  '    return (*h)[0]',
  '}',
].join('\n');

export const topKHeapAlgo = {
  id: 'top-k-heap',
  name: 'Top-K 问题（小顶堆）',
  enName: 'Top-K Min Heap',
  category: 'heap-pq',
  tag: 'Top-K',
  viewType: 'stack-queue',
  analogy: '🏅 为什么找前 K 大反而用“小顶堆”？像只收前 2 名的荣誉殿堂：门槛是里面最弱的那个（堆顶最小）；新人进来只要超过 2 人，就把最弱的踢出去，最后留下的全是顶尖高手！',
  steps: [
    '维护一个容量上限为 k 的小顶堆（堆顶永远是当前前 K 名里的守门员）',
    '遍历每个数先入堆，一旦堆大小超过 k 就弹出堆顶最小值',
    '遍历结束时，堆里正好留着全局最大的 k 个数，堆顶就是第 k 大！',
  ],
  complexity: {
    avg: 'O(n log k)',
    space: 'O(k)',
    note: '海量数据流求 Top-K 标准解（只需 O(k) 内存，无需把全部数据装进内存）',
  },
  code: { java: topkJava, python: topkPython, go: topkGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    push: { java: 4, python: 4, go: 4 },
    pop: { java: 5, python: 5, go: 5 },
    done: { java: 7, python: 6, go: 7 },
  },
  generateFrames() {
    const nums = [3, 2, 1, 5, 6, 4];
    const k = 2;
    let heap = [];
    const frames = [];

    const snap = (action, badge, desc, step, curIdx) => {
      // 小顶堆排序后，最小元素在最顶部（renderStackQueueView 是 reverse 展示末尾在顶，所以把最小值放数组末尾）
      const asc = [...heap].sort((a, b) => a - b);
      const displayStack = [...asc].reverse(); // 末尾为堆顶最小，渲染在容器最上方
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '堆顶(守门员)', primaryVal: asc.length ? asc[0] : '—' },
        view: {
          type: 'stack-queue',
          mode: 'single-stack',
          input: [...nums],
          curIdx,
          stackName: `小顶堆 (上限 k=${k})`,
          stack: displayStack,
          topVal: asc[0],
        },
      });
    };

    snap('info', '初始化 k=2', '在 [3, 2, 1, 5, 6, 4] 中用容量 k = 2 的小顶堆维护最大的 2 个数', 'init', -1);

    for (let i = 0; i < nums.length; i++) {
      heap.push(nums[i]);
      heap.sort((a, b) => a - b);
      if (heap.length <= k) {
        snap('pivot', `入堆 ${nums[i]}`, `堆未满(${heap.length}/${k})，直接把 ${nums[i]} 加入小顶堆`, 'push', i);
      } else {
        const kicked = heap.shift();
        snap('swap', `踢掉最小 ${kicked}`, `加入 ${nums[i]} 后超过 k=2，弹出堆顶最小值 ${kicked}！当前留 [${heap.join(', ')}]`, 'pop', i);
      }
    }

    snap('done', `第 2 大 = ${heap[0]}`, `扫描完成！前 2 大元素为 [${heap.join(', ')}]，堆顶 ${heap[0]} 即第 2 大元素！`, 'done', nums.length);
    return frames;
  },
};

// ============================================================
// 2. LC 295. 数据流的中位数（对顶堆）
// ============================================================
const medJava = [
  '// left: 大顶堆存较小一半；right: 小顶堆存较大一半',
  'void addNum(int num) {',
  '    left.offer(num);             // 1. 先放进大顶堆',
  '    right.offer(left.poll());    // 2. 把最大那个平衡给右侧小顶堆',
  '    if (right.size() > left.size()) {',
  '        left.offer(right.poll()); // 3. 保证 left 数量 ≥ right',
  '    }',
  '}',
  'double findMedian() {',
  '    return left.size() > right.size() ? left.peek() : (left.peek() + right.peek()) / 2.0;',
  '}',
].join('\n');

const medPython = [
  '# left: 大顶堆存较小一半；right: 小顶堆存较大一半',
  'def add_num(num):',
  '    heappush(left, -num)',
  '    heappush(right, -heappop(left))   # 平衡最大值到右侧',
  '    if len(right) > len(left):',
  '        heappush(left, -heappop(right))  # 保证 left >= right',
  'def find_median():',
  '    return -left[0] if len(left) > len(right) else (-left[0] + right[0]) / 2',
].join('\n');

const medGo = [
  '// left: 大顶堆存较小一半；right: 小顶堆存较大一半',
  'func addNum(num int) {',
  '    pushMax(&left, num)',
  '    pushMin(&right, popMax(&left))   // 平衡到右侧',
  '    if len(right) > len(left) {',
  '        pushMax(&left, popMin(&right)) // 保证 left >= right',
  '    }',
  '}',
  'func findMedian() float64 {',
  '    if len(left) > len(right) { return float64(left[0]) }',
  '    return float64(left[0]+right[0]) / 2.0',
  '}',
].join('\n');

export const medianStreamAlgo = {
  id: 'median-stream',
  name: '数据流的中位数（对顶堆）',
  enName: 'Median from Data Stream',
  category: 'heap-pq',
  tag: 'LC 295',
  viewType: 'stack-queue',
  analogy: '⚖️ 把源源不断的数据切成两半：较小的一半放进“大顶堆”（堆顶是左半最大），较大的一半放进“小顶堆”（堆顶是右半最小），两堆顶碰在一起就是中位数！',
  steps: [
    '维护左大顶堆 left（存较小一半）和右小顶堆 right（存较大一半）',
    '新数先经 left 过滤出最大值送到 right，再按数量差平衡，始终保证 left 最多多 1 个',
    '求中位数 O(1)：奇数取 left 堆顶，偶数取两堆顶平均值',
  ],
  complexity: {
    avg: 'add O(log n) / find O(1)',
    space: 'O(n)',
    note: '对顶堆 Hard 经典神题（LC 295），动态维护流式数据的中位数/分位数',
  },
  code: { java: medJava, python: medPython, go: medGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    add: { java: 4, python: 4, go: 4 },
    rebalance: { java: 6, python: 6, go: 6 },
    median: { java: 10, python: 8, go: 10 },
  },
  generateFrames() {
    const stream = [5, 2, 8, 3, 10];
    const left = [];  // 大顶堆（升序排，末尾最大显示在顶）
    const right = []; // 小顶堆（降序排，末尾最小显示在顶）
    const medians = [];
    const frames = [];

    const getMed = () => {
      if (!left.length) return 0;
      const lTop = left[left.length - 1];
      if (left.length > right.length) return lTop;
      const rTop = right[right.length - 1];
      return (lTop + rTop) / 2;
    };

    const snap = (action, badge, desc, step) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '当前中位数', primaryVal: getMed() },
        view: {
          type: 'stack-queue',
          mode: 'dual-stack',
          leftTitle: '左 · 大顶堆',
          rightTitle: '右 · 小顶堆',
          outputLabel: '中位数序列',
          inStack: [...left],   // 左大顶堆（顶为最大）
          outStack: [...right], // 右小顶堆（顶为最小）
          output: [...medians],
        },
      });
    };

    snap('info', '初始化对顶堆', '数据流 [5, 2, 8, 3, 10] 依次到达，左侧大顶堆存小半边、右侧小顶堆存大半边', 'init');

    for (const num of stream) {
      left.push(num);
      left.sort((a, b) => a - b); // 末尾最大
      right.push(left.pop());
      right.sort((a, b) => b - a); // 末尾最小
      if (right.length > left.length) {
        left.push(right.pop());
        left.sort((a, b) => a - b);
      }
      const m = getMed();
      medians.push(m);
      snap(
        num === 10 ? 'done' : 'sorted',
        `流入 ${num} → 中位数 ${m}`,
        `加入 ${num} 并平衡对顶堆：左大顶堆顶=${left[left.length - 1]}，右小顶堆顶=${right.length ? right[right.length - 1] : '空'} → 中位数 = ${m}`,
        num === 10 ? 'median' : 'rebalance'
      );
    }

    return frames;
  },
};
