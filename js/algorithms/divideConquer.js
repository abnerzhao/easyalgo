// 分治算法：快速幂、快速选择第 K 大元素 (LC 215)

// ============================================================
// 1. 快速幂 (Fast Exponentiation)
// ============================================================
const powJava = [
  'long fastPow(long base, int n) {',
  '    long ans = 1;',
  '    while (n > 0) {',
  '        if ((n & 1) == 1) { // 当前二进制末位为 1',
  '            ans *= base;    // 把当前底数累乘进结果',
  '        }',
  '        base *= base;       // 底数平方，准备下一位',
  '        n >>= 1;            // 指数右移一半',
  '    }',
  '    return ans;',
  '}',
].join('\n');

const powPython = [
  'def fast_pow(base, n):',
  '    ans = 1',
  '    while n > 0:',
  '        if n & 1:       # 当前二进制末位为 1',
  '            ans *= base # 把当前底数累乘进结果',
  '        base *= base    # 底数平方',
  '        n >>= 1         # 指数右移一半',
  '    return ans',
].join('\n');

const powGo = [
  'func fastPow(base, n int) int {',
  '    ans := 1',
  '    for n > 0 {',
  '        if n&1 == 1 { // 当前二进制末位为 1',
  '            ans *= base',
  '        }',
  '        base *= base  // 底数平方',
  '        n >>= 1       // 指数右移一半',
  '    }',
  '    return ans',
  '}',
].join('\n');

export const fastPowAlgo = {
  id: 'fast-pow',
  name: '快速幂',
  enName: 'Fast Exponentiation',
  category: 'divide',
  tag: '分治经典',
  viewType: 'fast-pow',
  analogy: '⚡ 算 2 的 10 次方不用傻傻连乘 10 次：把 10 拆成二进制 1010（即 8 + 2），一路平方算出 2¹、2²、2⁴、2⁸，只把二进制是 1 的那几位乘起来！',
  steps: [
    '把指数 n 看作二进制数，从最低位开始每次右移一位（折半）',
    '只要当前末位是 1（奇数），就把当前底数 base 乘进答案 ans',
    '每轮让底数自乘平方（base *= base），仅需 O(log n) 步算完',
  ],
  complexity: {
    avg: 'O(log n)',
    space: 'O(1)',
    note: 'LeetCode 50 (Pow(x, n)) 核心算法；密码学大数取模与矩阵快速幂的基础',
  },
  code: { java: powJava, python: powPython, go: powGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    checkOdd: { java: 4, python: 4, go: 4 },
    mulAns: { java: 5, python: 5, go: 5 },
    square: { java: 7, python: 6, go: 7 },
    done: { java: 10, python: 8, go: 10 },
  },
  generateFrames() {
    const initBase = 2;
    const initN = 10; // 二进制 1010
    const bits = initN.toString(2).split(''); // ['1','0','1','0']
    let base = initBase;
    let n = initN;
    let ans = 1;
    let bitIdx = bits.length - 1;
    let ops = 0;
    const history = [];
    const frames = [];

    const push = (action, badge, desc, step, activeBit = bitIdx) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '乘法次数', primaryVal: ops },
        view: {
          type: 'fast-pow',
          expr: `${initBase}^${initN}`,
          bits,
          activeBit,
          base,
          n,
          ans,
          history: [...history],
        },
      });
    };

    push('info', '初始化', `目标计算 ${initBase}^${initN}（10 的二进制 = 1010），初始 ans = 1, base = 2`, 'init', bits.length - 1);

    while (n > 0) {
      const isOdd = (n & 1) === 1;
      push(
        'compare',
        `检查末位 = ${isOdd ? 1 : 0}`,
        `当前 n = ${n}（二进制末位为 ${isOdd ? '1，需要累乘 base' : '0，跳过累乘'}）`,
        'checkOdd',
        bitIdx
      );

      if (isOdd) {
        const prevAns = ans;
        ans *= base;
        ops++;
        history.push(`ans = ${prevAns} × ${base} = ${ans}`);
        push('swap', '累乘结果', `末位为 1：ans = ${prevAns} × ${base} = ${ans}`, 'mulAns', bitIdx);
      }

      n >>= 1;
      if (n > 0) {
        const prevBase = base;
        base *= base;
        ops++;
        history.push(`base = ${prevBase}² = ${base}，n 右移为 ${n}`);
        bitIdx--;
        push('bucket', '底数平方', `指数折半 n = ${n}，底数平方为 base = ${base}`, 'square', bitIdx);
      } else {
        bitIdx--;
      }
    }

    push('done', '计算完成', `计算完成！${initBase}^${initN} = ${ans}，仅用 ${ops} 次乘法`, 'done', -1);
    return frames;
  },
};

// ============================================================
// 2. LC 215. 数组中的第 K 个最大元素（快速选择 QuickSelect）
// ============================================================
const qsJava = [
  'int findKthLargest(int[] nums, int k) {',
  '    int target = nums.length - k; // 转为升序后的目标下标',
  '    int l = 0, r = nums.length - 1;',
  '    while (l <= r) {',
  '        int p = partition(nums, l, r); // 类似快排做一次分区',
  '        if (p == target) return nums[p];      // 恰好命中！',
  '        else if (p < target) l = p + 1;       // 丢弃左半，去右边找',
  '        else r = p - 1;                       // 丢弃右半，去左边找',
  '    }',
  '    return -1;',
  '}',
].join('\n');

const qsPython = [
  'def find_kth_largest(nums, k):',
  '    target = len(nums) - k  # 转为升序目标下标',
  '    l, r = 0, len(nums) - 1',
  '    while l <= r:',
  '        p = partition(nums, l, r)  # 做一次分区',
  '        if p == target: return nums[p]',
  '        elif p < target: l = p + 1  # 丢弃左半',
  '        else: r = p - 1             # 丢弃右半',
  '    return -1',
].join('\n');

const qsGo = [
  'func findKthLargest(nums []int, k int) int {',
  '    target := len(nums) - k // 转为升序目标下标',
  '    l, r := 0, len(nums)-1',
  '    for l <= r {',
  '        p := partition(nums, l, r)',
  '        if p == target { return nums[p] }',
  '        if p < target { l = p + 1 } else { r = p - 1 }',
  '    }',
  '    return -1',
  '}',
].join('\n');

export const quickSelectAlgo = {
  id: 'quick-select',
  name: '第 K 大元素（快速选择）',
  enName: 'QuickSelect',
  category: 'divide',
  tag: 'LC 215',
  viewType: 'array-search',
  analogy: '✂️ 快排的“只排一半”版本：每次选基准分完左右两队后，看目标下标在哪一侧，直接扔掉另一整半不管，平均 O(n) 搞定 Top-K！',
  steps: [
    '把“第 k 大”转换为升序数组里的目标下标 target = n - k',
    '对当前区间 [l..r] 做一次快排分区，确定基准最终位置 p',
    '若 p == target 直接返回；否则只进入包含 target 的那一半继续分区',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(1)',
    note: '字节/阿里/腾讯面试最高频 Top-5 题之一（LC 215）；无需完整排序',
  },
  code: { java: qsJava, python: qsPython, go: qsGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    partition: { java: 5, python: 5, go: 5 },
    found: { java: 6, python: 6, go: 6 },
    goRight: { java: 7, python: 7, go: 7 },
    goLeft: { java: 8, python: 8, go: 7 },
  },
  generateFrames() {
    const nums = [32, 18, 45, 9, 27, 61, 14, 38];
    const k = 2; // 找第 2 大 -> 升序下标 6 (45)
    const target = nums.length - k;
    const frames = [];
    let l = 0;
    let r = nums.length - 1;
    let rounds = 0;

    const push = (action, badge, desc, step, viewExtra = {}) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '分区轮数', primaryVal: rounds },
        view: {
          type: 'array-search',
          array: [...nums],
          meta: [`寻找第 ${k} 大元素（目标下标 target = ${target}）`, `当前搜索区间 [${l} .. ${r}]`],
          activeRange: [l, r],
          targetIdx: target,
          ...viewExtra,
        },
      });
    };

    push('info', '转换目标', `找第 ${k} 大元素等价于找升序后的下标 target = ${target}`, 'init', {
      pointers: { [l]: 'L', [r]: 'R', [target]: '目标位' },
    });

    while (l <= r) {
      rounds++;
      const pivot = nums[r];
      let i = l;
      for (let j = l; j < r; j++) {
        if (nums[j] <= pivot) {
          [nums[i], nums[j]] = [nums[j], nums[i]];
          i++;
        }
      }
      [nums[i], nums[r]] = [nums[r], nums[i]];
      const p = i;

      push(
        'pivot',
        `第 ${rounds} 轮分区`,
        `以 ${pivot} 为基准分区完成，它落在下标 p = ${p}（左侧均 ≤ ${pivot}，右侧均 > ${pivot}）`,
        'partition',
        { pivot: [p], pointers: { [p]: `p=${p}`, [target]: p === target ? '命中!' : '目标位' } }
      );

      if (p === target) {
        push('done', '找到答案', `p == target (${target})！第 ${k} 大的元素就是 nums[${p}] = ${nums[p]}`, 'found', {
          found: [p],
          pointers: { [p]: `第${k}大` },
        });
        break;
      } else if (p < target) {
        l = p + 1;
        push('info', '淘汰左半', `p (${p}) < target (${target})，左半 [0..${p}] 全部丢弃，去 [${l}..${r}] 继续找`, 'goRight', {
          activeRange: [l, r],
          pointers: { [l]: 'L', [r]: 'R' },
        });
      } else {
        r = p - 1;
        push('info', '淘汰右半', `p (${p}) > target (${target})，右半 [${p}..${nums.length - 1}] 全部丢弃，去 [${l}..${r}] 继续找`, 'goLeft', {
          activeRange: [l, r],
          pointers: { [l]: 'L', [r]: 'R' },
        });
      }
    }

    return frames;
  },
};

// ============================================================
// 3. LC 53. 最大子数组和（分治法）
// ============================================================
const maxSubJava = [
  'int maxSubArray(int[] nums, int l, int r) {',
  '    if (l == r) return nums[l]; // 单个元素直接返回',
  '    int m = l + (r - l) / 2;',
  '    int leftMax  = maxSubArray(nums, l, m);     // 1. 纯左半最大',
  '    int rightMax = maxSubArray(nums, m + 1, r); // 2. 纯右半最大',
  '    int crossMax = maxCrossSum(nums, l, m, r);  // 3. 跨越中点最大',
  '    return Math.max(Math.max(leftMax, rightMax), crossMax);',
  '}',
].join('\n');

const maxSubPython = [
  'def max_sub_array(nums, l, r):',
  '    if l == r: return nums[l]  # 单个元素直接返回',
  '    m = (l + r) // 2',
  '    left_max  = max_sub_array(nums, l, m)      # 1. 纯左半最大',
  '    right_max = max_sub_array(nums, m + 1, r)  # 2. 纯右半最大',
  '    cross_max = max_cross_sum(nums, l, m, r)   # 3. 跨越中点最大',
  '    return max(left_max, right_max, cross_max)',
].join('\n');

const maxSubGo = [
  'func maxSubArray(nums []int, l, r int) int {',
  '    if l == r { return nums[l] } // 单个元素直接返回',
  '    m := l + (r-l)/2',
  '    leftMax  := maxSubArray(nums, l, m)     // 1. 纯左半最大',
  '    rightMax := maxSubArray(nums, m+1, r)   // 2. 纯右半最大',
  '    crossMax := maxCrossSum(nums, l, m, r)  // 3. 跨越中点最大',
  '    return max(leftMax, max(rightMax, crossMax))',
  '}',
].join('\n');

export const maxSubarrayAlgo = {
  id: 'max-subarray',
  name: '最大子数组和（分治）',
  enName: 'Max Subarray (D&C)',
  category: 'divide',
  tag: 'LC 53',
  viewType: 'array-search',
  analogy: '🍰 把蛋糕从中间切一刀，最甜的那一段只可能有 3 种去处：全在左半边、全在右半边、或者正好横跨切口！三者 PK 取最大即可。',
  steps: [
    '把数组区间 [l..r] 从中点 m 拆成左半 [l..m] 和右半 [m+1..r]',
    '分别递归求出左半最大子段和、右半最大子段和',
    '从中点 m 分别向左、向右累加求出跨中点最大和，三者取最大值合并返回',
  ],
  complexity: {
    avg: 'O(n log n)',
    space: 'O(log n)',
    note: 'LC 53 经典分治解法（进阶：Kadane 动态规划可做到 O(n)）',
  },
  code: { java: maxSubJava, python: maxSubPython, go: maxSubGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    split: { java: 3, python: 3, go: 3 },
    cross: { java: 6, python: 6, go: 6 },
    merge: { java: 7, python: 7, go: 7 },
  },
  generateFrames() {
    const nums = [-2, 1, -3, 4, -1, 2, 1, -5];
    const frames = [];
    let bestGlobal = -Infinity;

    function solve(l, r) {
      if (l === r) return { sum: nums[l], lo: l, hi: r };
      const m = l + Math.floor((r - l) / 2);

      const leftRes = solve(l, m);
      const rightRes = solve(m + 1, r);

      // 计算跨中点最优子段
      let sum = 0;
      let leftBest = -Infinity;
      let bestL = m;
      for (let i = m; i >= l; i--) {
        sum += nums[i];
        if (sum > leftBest) {
          leftBest = sum;
          bestL = i;
        }
      }
      sum = 0;
      let rightBest = -Infinity;
      let bestR = m + 1;
      for (let j = m + 1; j <= r; j++) {
        sum += nums[j];
        if (sum > rightBest) {
          rightBest = sum;
          bestR = j;
        }
      }
      const crossRes = { sum: leftBest + rightBest, lo: bestL, hi: bestR };

      let winner = leftRes;
      let winLabel = '纯左半';
      if (rightRes.sum > winner.sum) {
        winner = rightRes;
        winLabel = '纯右半';
      }
      if (crossRes.sum > winner.sum) {
        winner = crossRes;
        winLabel = '跨中点';
      }
      if (winner.sum > bestGlobal) bestGlobal = winner.sum;

      // 仅记录长度 >= 2 的合并关键帧，节奏紧凑
      const crossIndices = [];
      for (let k = crossRes.lo; k <= crossRes.hi; k++) crossIndices.push(k);
      const winIndices = [];
      for (let k = winner.lo; k <= winner.hi; k++) winIndices.push(k);

      frames.push({
        action: 'compare',
        badge: `跨中点 [${l}..${r}]`,
        desc: `区间 [${l}..${r}] 中点 m=${m}：左最大=${leftRes.sum}，右最大=${rightRes.sum}，跨中点 [${crossRes.lo}..${crossRes.hi}] 和=${crossRes.sum}`,
        step: 'cross',
        stats: { primaryLabel: '当前最大和', primaryVal: bestGlobal },
        view: {
          type: 'array-search',
          array: [...nums],
          meta: [`分治区间 [${l}..${r}] (m=${m})`, `左=${leftRes.sum} ｜ 跨=${crossRes.sum} ｜ 右=${rightRes.sum}`],
          activeRange: [l, r],
          comparing: crossIndices,
          pointers: { [m]: 'm' },
        },
      });

      frames.push({
        action: l === 0 && r === nums.length - 1 ? 'done' : 'sorted',
        badge: l === 0 && r === nums.length - 1 ? '最终答案' : `合并胜出`,
        desc:
          l === 0 && r === nums.length - 1
            ? `全局最大子数组为 [${winner.lo}..${winner.hi}]（${nums.slice(winner.lo, winner.hi + 1).join(', ')}），最大和 = ${winner.sum}！`
            : `区间 [${l}..${r}] 合并：${winLabel}胜出，最优子段 [${winner.lo}..${winner.hi}]，和 = ${winner.sum}`,
        step: 'merge',
        stats: { primaryLabel: '最大子数组和', primaryVal: winner.sum },
        view: {
          type: 'array-search',
          array: [...nums],
          meta: [`区间 [${l}..${r}] 胜出方案：${winLabel}`, `最优和 = ${winner.sum}`],
          activeRange: [l, r],
          found: winIndices,
          pointers: { [winner.lo]: '起', [winner.hi]: '止' },
        },
      });

      return winner;
    }

    frames.push({
      action: 'info',
      badge: '开始分治',
      desc: '在数组 [-2, 1, -3, 4, -1, 2, 1, -5] 中寻找连续子数组的最大和',
      step: 'init',
      stats: { primaryLabel: '最大子数组和', primaryVal: '—' },
      view: {
        type: 'array-search',
        array: [...nums],
        meta: ['原数组共 8 个元素', '将自底向上合并左/右/跨中点'],
        activeRange: [0, nums.length - 1],
      },
    });

    solve(0, nums.length - 1);
    return frames;
  },
};
