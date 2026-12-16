// 贪心算法：跳跃游戏 (LC 55)、区间调度-最多不重叠区间 (LC 435)

// ============================================================
// 1. LC 55. 跳跃游戏 (Jump Game)
// ============================================================
const jumpJava = [
  'boolean canJump(int[] nums) {',
  '    int maxReach = 0; // 当前能到达的最远下标',
  '    for (int i = 0; i < nums.length; i++) {',
  '        if (i > maxReach) return false; // 断层了，跳不过来',
  '        // 贪心更新最远可达位置',
  '        maxReach = Math.max(maxReach, i + nums[i]);',
  '        if (maxReach >= nums.length - 1) return true;',
  '    }',
  '    return true;',
  '}',
].join('\n');

const jumpPython = [
  'def can_jump(nums):',
  '    max_reach = 0  # 当前能到达的最远下标',
  '    for i, step in enumerate(nums):',
  '        if i > max_reach: return False  # 跳不过来',
  '        max_reach = max(max_reach, i + step)',
  '        if max_reach >= len(nums) - 1: return True',
  '    return True',
].join('\n');

const jumpGo = [
  'func canJump(nums []int) bool {',
  '    maxReach := 0 // 当前能到达的最远下标',
  '    for i, step := range nums {',
  '        if i > maxReach { return false }',
  '        if i+step > maxReach { maxReach = i + step }',
  '        if maxReach >= len(nums)-1 { return true }',
  '    }',
  '    return true',
  '}',
].join('\n');

export const jumpGameAlgo = {
  id: 'jump-game',
  name: '跳跃游戏',
  enName: 'Jump Game',
  category: 'greedy',
  tag: 'LC 55',
  viewType: 'array-search',
  analogy: '🐸 不用纠结具体跳哪几步，只管维护一个“当前最远能摸到的边界 maxReach”，每走一格就贪心把边界往右扩，只要覆盖到终点就稳赢！',
  steps: [
    '维护最远可达下标 maxReach，初始为 0',
    '遍历每个位置 i：若 i > maxReach 说明卡在断层，直接返回 false',
    '否则用 i + nums[i] 贪心刷新 maxReach，一旦覆盖终点就返回 true',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(1)',
    note: 'LeetCode 55 贪心经典题；把“选具体路径”转化为“维护覆盖范围”',
  },
  code: { java: jumpJava, python: jumpPython, go: jumpGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    check: { java: 4, python: 4, go: 4 },
    update: { java: 6, python: 5, go: 5 },
    done: { java: 7, python: 6, go: 6 },
  },
  generateFrames() {
    const nums = [2, 3, 1, 1, 2, 0, 1];
    const n = nums.length;
    let maxReach = 0;
    const frames = [];

    const push = (action, badge, desc, step, viewExtra = {}) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '最远可达', primaryVal: Math.min(maxReach, n - 1) },
        view: {
          type: 'array-search',
          array: [...nums],
          meta: [`终点下标 = ${n - 1}`, `当前最远可达 maxReach = ${maxReach}`],
          activeRange: [0, Math.min(maxReach, n - 1)],
          ...viewExtra,
        },
      });
    };

    push('info', '初始化', `起点在下标 0，目标到达终点下标 ${n - 1}，初始 maxReach = 0`, 'init', {
      pointers: { 0: '起点', [n - 1]: '终点' },
    });

    for (let i = 0; i < n; i++) {
      const reach = i + nums[i];
      push('compare', `站上位置 ${i}`, `位置 ${i} 可跳 ${nums[i]} 步，最远能摸到 ${i} + ${nums[i]} = ${reach}`, 'check', {
        comparing: [i],
        pointers: { [i]: `i (+${nums[i]})`, [Math.min(maxReach, n - 1)]: 'maxReach' },
      });

      if (reach > maxReach) {
        maxReach = reach;
        push('swap', '扩大边界', `贪心更新最远可达边界 maxReach = ${maxReach}`, 'update', {
          pivot: [i],
          activeRange: [0, Math.min(maxReach, n - 1)],
          pointers: { [i]: 'i', [Math.min(maxReach, n - 1)]: '新边界' },
        });
      }

      if (maxReach >= n - 1) {
        push('done', '可以到达', `maxReach (${maxReach}) ≥ 终点 (${n - 1})，返回 true！`, 'done', {
          found: [n - 1],
          activeRange: [0, n - 1],
          pointers: { [n - 1]: '可达!' },
        });
        break;
      }
    }

    return frames;
  },
};

// ============================================================
// 2. LC 435. 区间调度（最多不重叠区间）
// ============================================================
const intervalJava = [
  'int maxNonOverlap(int[][] intervals) {',
  '    // 1. 按结束时间从小到大排序（贪心核心！）',
  '    Arrays.sort(intervals, (a, b) -> a[1] - b[1]);',
  '    int count = 0, lastEnd = Integer.MIN_VALUE;',
  '    for (int[] iv : intervals) {',
  '        if (iv[0] >= lastEnd) { // 不重叠，立刻选中！',
  '            count++;',
  '            lastEnd = iv[1];',
  '        }',
  '    }',
  '    return count;',
  '}',
].join('\n');

const intervalPython = [
  'def max_non_overlap(intervals):',
  '    # 1. 按结束时间从小到大排序（贪心核心！）',
  '    intervals.sort(key=lambda x: x[1])',
  '    count, last_end = 0, float("-inf")',
  '    for start, end in intervals:',
  '        if start >= last_end:  # 不重叠，立刻选中',
  '            count += 1',
  '            last_end = end',
  '    return count',
].join('\n');

const intervalGo = [
  'func maxNonOverlap(intervals [][]int) int {',
  '    // 1. 按结束时间从小到大排序（贪心核心！）',
  '    sort.Slice(intervals, func(i, j int) bool {',
  '        return intervals[i][1] < intervals[j][1]',
  '    })',
  '    count, lastEnd := 0, math.MinInt',
  '    for _, iv := range intervals {',
  '        if iv[0] >= lastEnd { // 不重叠，立刻选中',
  '            count++; lastEnd = iv[1]',
  '        }',
  '    }',
  '    return count',
  '}',
].join('\n');

export const intervalScheduleAlgo = {
  id: 'interval-schedule',
  name: '区间调度（最多会议）',
  enName: 'Interval Scheduling',
  category: 'greedy',
  tag: 'LC 435',
  viewType: 'intervals',
  analogy: '📅 一天内想参加尽量多的会议怎么选？每次都挑“结束得最早”的那个会！因为越早散会，留给后面会议的时间就越多！',
  steps: [
    '把所有区间按「结束时间」从小到大排序',
    '记录上一个已选会议的结束时间 lastEnd',
    '依次检查：开始时间 ≥ lastEnd 就选中并更新 lastEnd；否则冲突跳过',
  ],
  complexity: {
    avg: 'O(n log n)',
    space: 'O(1)',
    note: '区间贪心母题（LC 435 无重叠区间 / LC 452 引爆气球均是同一套路）',
  },
  code: { java: intervalJava, python: intervalPython, go: intervalGo },
  lineMap: {
    sort: { java: 3, python: 3, go: 3 },
    check: { java: 6, python: 6, go: 8 },
    pick: { java: 7, python: 7, go: 9 },
    skip: { java: 6, python: 6, go: 8 },
    done: { java: 11, python: 9, go: 12 },
  },
  generateFrames() {
    const raw = [
      { id: 'A', s: 1, e: 4 },
      { id: 'B', s: 2, e: 5 },
      { id: 'C', s: 4, e: 6 },
      { id: 'D', s: 5, e: 9 },
      { id: 'E', s: 6, e: 8 },
      { id: 'F', s: 8, e: 10 },
    ];
    const items = [...raw].sort((a, b) => a.e - b.e);
    const statuses = items.map(() => 'pending'); // pending | current | picked | skipped
    const frames = [];
    let count = 0;
    let lastEnd = 0;

    const snap = (action, badge, desc, step, curIdx = -1) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已选会议', primaryVal: count },
        view: {
          type: 'intervals',
          maxTime: 10,
          lastEnd,
          items: items.map((it, idx) => ({
            ...it,
            status: idx === curIdx ? 'current' : statuses[idx],
          })),
        },
      });
    };

    snap('info', '按结束排序', '已按结束时间升序排好 6 场会议，准备依次贪心挑选', 'sort');

    for (let i = 0; i < items.length; i++) {
      const iv = items[i];
      snap(
        'compare',
        `检查会议 ${iv.id}`,
        `检查会议 ${iv.id} [${iv.s}, ${iv.e}]：开始时间 ${iv.s} vs 上场结束时间 ${lastEnd}`,
        'check',
        i
      );

      if (iv.s >= lastEnd) {
        count++;
        lastEnd = iv.e;
        statuses[i] = 'picked';
        snap('sorted', `选中 ${iv.id}`, `${iv.s} ≥ 上场结束时间，不冲突！选中会议 ${iv.id}，更新 lastEnd = ${lastEnd}`, 'pick');
      } else {
        statuses[i] = 'skipped';
        snap('swap', `冲突跳过`, `${iv.s} < ${lastEnd}，与已选会议重叠，直接跳过 ${iv.id}`, 'skip');
      }
    }

    snap('done', '调度完成', `贪心完成！最多可安排 ${count} 场互不重叠的会议（${items.filter((_, i) => statuses[i] === 'picked').map((x) => x.id).join('、')}）`, 'done');
    return frames;
  },
};

// ============================================================
// 3. LC 455. 分发饼干 (Assign Cookies)
// ============================================================
const cookieJava = [
  'int findContentChildren(int[] g, int[] s) {',
  '    Arrays.sort(g); Arrays.sort(s); // 胃口与饼干双双升序排序',
  '    int i = 0, j = 0;',
  '    while (i < g.length && j < s.length) {',
  '        if (s[j] >= g[i]) { // 当前饼干够吃，满足孩子 i！',
  '            i++;',
  '        }',
  '        j++; // 无论够不够吃，这块饼干都要往后移',
  '    }',
  '    return i;',
  '}',
].join('\n');

const cookiePython = [
  'def find_content_children(g, s):',
  '    g.sort(); s.sort()  # 胃口与饼干双双升序排序',
  '    i = j = 0',
  '    while i < len(g) and j < len(s):',
  '        if s[j] >= g[i]:  # 够吃，满足孩子 i',
  '            i += 1',
  '        j += 1            # 饼干指针后移',
  '    return i',
].join('\n');

const cookieGo = [
  'func findContentChildren(g, s []int) int {',
  '    sort.Ints(g); sort.Ints(s) // 双双升序排序',
  '    i, j := 0, 0',
  '    for i < len(g) && j < len(s) {',
  '        if s[j] >= g[i] { i++ } // 够吃，满足孩子 i',
  '        j++                     // 饼干指针后移',
  '    }',
  '    return i',
  '}',
].join('\n');

export const assignCookiesAlgo = {
  id: 'assign-cookies',
  name: '分发饼干',
  enName: 'Assign Cookies',
  category: 'greedy',
  tag: 'LC 455',
  viewType: 'dual-array',
  analogy: '🍪 想用有限的饼干喂饱尽量多的孩子：绝不拿大饼干去喂小胃口！把胃口和饼干都从小到大排好，每次用“刚好够吃的最小饼干”满足“胃口最小的孩子”。',
  steps: [
    '将孩子胃口数组 g[] 和饼干尺寸数组 s[] 都升序排序',
    '双指针 i、j 分别指向当前最小胃口孩子与当前最小饼干',
    '若 s[j] ≥ g[i] 则配对成功（i、j 同右移）；否则这块饼干太小跳过（仅 j 右移）',
  ],
  complexity: {
    avg: 'O(n log n)',
    space: 'O(1)',
    note: 'LeetCode 455 贪心入门第一题；排序 + 双指针就近匹配的典型范式',
  },
  code: { java: cookieJava, python: cookiePython, go: cookieGo },
  lineMap: {
    sort: { java: 2, python: 2, go: 2 },
    match: { java: 6, python: 6, go: 5 },
    skip: { java: 8, python: 7, go: 6 },
    done: { java: 10, python: 8, go: 8 },
  },
  generateFrames() {
    const g = [1, 2, 3];
    const s = [1, 1, 2, 3];
    let i = 0;
    let j = 0;
    const matchedG = [];
    const matchedS = [];
    const skippedS = [];
    const frames = [];

    const snap = (action, badge, desc, step, curI = i, curJ = j) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已满足孩子', primaryVal: i },
        view: {
          type: 'dual-array',
          topLabel: '孩子胃口 g[]',
          bottomLabel: '饼干尺寸 s[]',
          top: [...g],
          bottom: [...s],
          curTop: curI < g.length ? curI : -1,
          curBottom: curJ < s.length ? curJ : -1,
          matchedTop: [...matchedG],
          matchedBottom: [...matchedS],
          skippedBottom: [...skippedS],
        },
      });
    };

    snap('info', '升序排好', '孩子胃口 [1, 2, 3]，饼干尺寸 [1, 1, 2, 3]，从左往右贪心匹配', 'sort');

    while (i < g.length && j < s.length) {
      if (s[j] >= g[i]) {
        matchedG.push(i);
        matchedS.push(j);
        const ci = i;
        const cj = j;
        i++;
        j++;
        snap('sorted', '配对成功', `饼干 s[${cj}]=${s[cj]} ≥ 胃口 g[${ci}]=${g[ci]}，刚好喂饱孩子 ${ci}！`, 'match', ci, cj);
      } else {
        skippedS.push(j);
        const cj = j;
        j++;
        snap('swap', '饼干太小', `饼干 s[${cj}]=${s[cj]} < 胃口 g[${i}]=${g[i]}，喂不饱，跳过换下一块`, 'skip', i, cj);
      }
    }

    snap('done', '分配完成', `贪心完成！共满足了 ${i} 个孩子`, 'done', -1, -1);
    return frames;
  },
};

// ============================================================
// 4. LC 122. 买卖股票的最佳时机 II (Best Time to Buy & Sell Stock II)
// ============================================================
const stockJava = [
  'int maxProfit(int[] prices) {',
  '    int profit = 0;',
  '    for (int i = 1; i < prices.length; i++) {',
  '        // 只要今天比昨天贵，就把这段上涨差价收入囊中！',
  '        if (prices[i] > prices[i - 1]) {',
  '            profit += prices[i] - prices[i - 1];',
  '        }',
  '    }',
  '    return profit;',
  '}',
].join('\n');

const stockPython = [
  'def max_profit(prices):',
  '    profit = 0',
  '    for i in range(1, len(prices)):',
  '        # 只要今天比昨天贵，就把这段上涨差价收入囊中',
  '        if prices[i] > prices[i - 1]:',
  '            profit += prices[i] - prices[i - 1]',
  '    return profit',
].join('\n');

const stockGo = [
  'func maxProfit(prices []int) int {',
  '    profit := 0',
  '    for i := 1; i < len(prices); i++ {',
  '        // 只要今天比昨天贵，就把这段上涨差价收入囊中',
  '        if prices[i] > prices[i-1] {',
  '            profit += prices[i] - prices[i-1]',
  '        }',
  '    }',
  '    return profit',
  '}',
].join('\n');

export const buySellStockAlgo = {
  id: 'buy-sell-stock',
  name: '买卖股票 II',
  enName: 'Stock Profit II',
  category: 'greedy',
  tag: 'LC 122',
  viewType: 'stock-chart',
  analogy: '📈 可以无限次买卖股票，怎么赚最多？把连续上涨拆成每一天的涨跌幅，只要“明天比今天涨”就吃掉这段差价，所有下跌段统统空仓躲过！',
  steps: [
    '把跨多天的利润拆解成相邻两天的差价之和',
    '从第 1 天遍历到最后一天，比较 prices[i] 与 prices[i - 1]',
    '只要 prices[i] > prices[i - 1] 就贪心累加正差价，下跌直接跳过',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(1)',
    note: 'LeetCode 122 高频贪心题；经典思想“利润分解：只收集所有正斜率线段”',
  },
  code: { java: stockJava, python: stockPython, go: stockGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    gain: { java: 6, python: 6, go: 6 },
    drop: { java: 5, python: 5, go: 5 },
    done: { java: 9, python: 7, go: 9 },
  },
  generateFrames() {
    const prices = [7, 1, 5, 3, 6, 4];
    let profit = 0;
    const gainedSegs = []; // 存储盈利段起始下标 i-1
    const frames = [];

    const snap = (action, badge, desc, step, curSeg = -1) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '累计利润', primaryVal: profit },
        view: {
          type: 'stock-chart',
          prices: [...prices],
          curSeg,
          gainedSegs: [...gainedSegs],
          profit,
        },
      });
    };

    snap('info', '开始扫描', '股价走势 [7, 1, 5, 3, 6, 4]，准备收集所有上涨波段的利润', 'init');

    for (let i = 1; i < prices.length; i++) {
      const diff = prices[i] - prices[i - 1];
      if (diff > 0) {
        profit += diff;
        gainedSegs.push(i - 1);
        snap('sorted', `上涨 +${diff}`, `第 ${i - 1}→${i} 天：${prices[i - 1]} → ${prices[i]}，吃下正差价 +${diff}，累计利润 = ${profit}`, 'gain', i - 1);
      } else {
        snap('compare', `下跌跳过`, `第 ${i - 1}→${i} 天：${prices[i - 1]} → ${prices[i]}（${diff}），空仓跳过不买`, 'drop', i - 1);
      }
    }

    snap('done', '交易完成', `所有上涨段收集完毕！最大总利润 = ${profit}（+4 与 +3）`, 'done');
    return frames;
  },
};
