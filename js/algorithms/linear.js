// 线性非比较排序：计数排序、基数排序

function makeFrame(arr, opts = {}) {
  return {
    array: [...arr],
    action: opts.action || 'info',
    badge: opts.badge || '步骤',
    desc: opts.desc || '',
    line: opts.line || 1,
    highlights: {
      active: opts.active || [],
      comparing: opts.comparing || [],
      swapping: opts.swapping || [],
      pivot: opts.pivot || [],
      sorted: opts.sorted || [],
      group: opts.group || [],
    },
    pointers: opts.pointers || {},
    range: opts.range || null,
    pivotValue: opts.pivotValue ?? null,
    aux: opts.aux || null,
    stats: {
      comparisons: opts.comparisons ?? 0,
      swaps: opts.swaps ?? 0,
    },
  };
}

function rangeIdx(start, end) {
  const res = [];
  for (let i = start; i <= end; i++) res.push(i);
  return res;
}

// ============================================================
// 8. 计数排序 (Counting Sort)
// ============================================================
const countingJavaCode = [
  'void countingSort(int[] arr) {',
  '    int min = min(arr), max = max(arr);',
  '    // 1. 开辟计数桶，统计每个数值出现次数',
  '    int[] count = new int[max - min + 1];',
  '    for (int num : arr) {',
  '        count[num - min]++;',
  '    }',
  '    // 2. 按数值从小到大，把桶里的数依次写回原数组',
  '    int idx = 0;',
  '    for (int v = 0; v < count.length; v++) {',
  '        while (count[v] > 0) {',
  '            arr[idx++] = v + min;',
  '            count[v]--;',
  '        }',
  '    }',
  '}',
].join('\n');

const countingPythonCode = [
  'def counting_sort(arr):',
  '    lo, hi = min(arr), max(arr)',
  '    # 1. 开辟计数桶，统计每个数值出现次数',
  '    count = [0] * (hi - lo + 1)',
  '    for num in arr:',
  '        count[num - lo] += 1',
  '    # 2. 按数值从小到大写回原数组',
  '    idx = 0',
  '    for v, c in enumerate(count):',
  '        for _ in range(c):',
  '            arr[idx] = v + lo',
  '            idx += 1',
].join('\n');

const countingGoCode = [
  'func countingSort(arr []int) {',
  '    lo, hi := minVal(arr), maxVal(arr)',
  '    // 1. 开辟计数桶，统计每个数值出现次数',
  '    count := make([]int, hi-lo+1)',
  '    for _, num := range arr {',
  '        count[num-lo]++',
  '    }',
  '    // 2. 按数值从小到大写回原数组',
  '    idx := 0',
  '    for v := 0; v < len(count); v++ {',
  '        for count[v] > 0 {',
  '            arr[idx] = v + lo',
  '            idx++',
  '            count[v]--',
  '        }',
  '    }',
  '}',
].join('\n');

export const countingSortAlgo = {
  id: 'counting',
  name: '计数排序',
  enName: 'Counting Sort',
  category: 'sort',
  subCategory: '线性非比较排序',
  viewType: 'bars',
  defaultData: [4, 2, 2, 8, 3, 3, 1, 5, 2],
  analogy: '🧮 像老师统计考试分数段：不拿两张卷子互相比较，而是准备 0~10 分的表格，看到几分就画一笔“正”字，最后按分数从小到大抄出来。',
  steps: [
    '找出最小值 min 和最大值 max，开辟对应范围的计数桶 count[]',
    '遍历原数组，每个数字落入对应的桶，计数加 1',
    '从小到大遍历计数桶，桶里记了几次就往原数组写回几次',
  ],
  complexity: {
    avg: 'O(n + k)',
    worst: 'O(n + k)',
    best: 'O(n + k)',
    space: 'O(k)',
    stable: true,
    note: '非比较排序，突破 O(n log n) 下界；适合整数且数值范围 k 较小的场景',
  },
  javaCode: countingJavaCode,
  code: { java: countingJavaCode, python: countingPythonCode, go: countingGoCode },
  langLines: {
    python: { 4: 4, 6: 6, 12: 11, 16: 12 },
    go: { 4: 4, 6: 6, 12: 12, 16: 17 },
  },
  prepareInput(input) {
    if (input.length === 0) return { data: [], notice: '' };
    const min = Math.min(...input);
    const max = Math.max(...input);
    if (max - min > 25) {
      // 避免桶数量过大导致 DOM 难以展示，线性映射到 0~15
      const mapped = input.map((v) => Math.round(((v - min) / (max - min)) * 15));
      return {
        data: mapped,
        notice: `当前输入极差 (${max - min}) 较大，为便于展示计数桶，已按比例映射到 0~15 区间进行演示。`,
      };
    }
    return { data: [...input], notice: '' };
  },
  generateFrames(input) {
    const arr = [...input];
    const n = arr.length;
    const frames = [];
    let swaps = 0;

    if (n === 0) {
      frames.push(makeFrame(arr, { action: 'done', badge: '完成', desc: '空数组无需排序', line: 16 }));
      return frames;
    }

    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const k = max - min + 1;
    const count = new Array(k).fill(0);

    frames.push(makeFrame(arr, {
      action: 'info',
      badge: '建桶',
      desc: `范围 [${min}..${max}]，开辟长度为 ${k} 的计数数组 count[]`,
      line: 4,
      aux: { type: 'count', min, counts: [...count], activeBucket: -1 },
      comparisons: 0,
      swaps,
    }));

    // 阶段 1：统计出现次数
    for (let i = 0; i < n; i++) {
      const val = arr[i];
      const bucket = val - min;
      count[bucket]++;
      frames.push(makeFrame(arr, {
        action: 'bucket',
        badge: '计数 +1',
        desc: `读取 arr[${i}] = ${val}，对应桶 [${val}] 计数变为 ${count[bucket]}`,
        line: 6,
        active: [i],
        pointers: { [i]: 'i' },
        aux: { type: 'count', min, counts: [...count], activeBucket: bucket },
        comparisons: 0,
        swaps,
      }));
    }

    // 阶段 2：按序写回
    let idx = 0;
    for (let v = 0; v < k; v++) {
      while (count[v] > 0) {
        const val = v + min;
        arr[idx] = val;
        count[v]--;
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'overwrite',
          badge: '回写',
          desc: `从桶 [${val}] 取出一个写回 arr[${idx}]（桶剩余 ${count[v]}）`,
          line: 12,
          swapping: [idx],
          sorted: rangeIdx(0, idx - 1),
          pointers: { [idx]: 'idx' },
          aux: { type: 'count', min, counts: [...count], activeBucket: v },
          comparisons: 0,
          swaps,
        }));
        idx++;
      }
    }

    frames.push(makeFrame(arr, {
      action: 'done',
      badge: '完成',
      desc: `计数排序完成！全程 0 次元素比较，回写 ${swaps} 次`,
      line: 16,
      sorted: rangeIdx(0, n - 1),
      aux: { type: 'count', min, counts: [...count], activeBucket: -1 },
      comparisons: 0,
      swaps,
    }));

    return frames;
  },
};

// ============================================================
// 9. 基数排序 (Radix Sort)
// ============================================================
const radixJavaCode = [
  'void radixSort(int[] arr) {',
  '    int max = max(arr);',
  '    // 按个位(1)、十位(10)、百位(100)... 逐位分配与收集',
  '    for (int exp = 1; max / exp > 0; exp *= 10) {',
  '        List<Integer>[] buckets = new List[10];',
  '        for (int i = 0; i < 10; i++) buckets[i] = new ArrayList<>();',
  '        // 1. 按当前数位放入 0~9 号桶',
  '        for (int num : arr) {',
  '            int digit = (num / exp) % 10;',
  '            buckets[digit].add(num);',
  '        }',
  '        // 2. 按 0~9 顺序从桶中倒回原数组',
  '        int idx = 0;',
  '        for (int d = 0; d < 10; d++) {',
  '            for (int num : buckets[d]) arr[idx++] = num;',
  '        }',
  '    }',
  '}',
].join('\n');

function getDigitName(exp) {
  if (exp === 1) return '个位';
  if (exp === 10) return '十位';
  if (exp === 100) return '百位';
  if (exp === 1000) return '千位';
  return `第 ${Math.round(Math.log10(exp)) + 1} 位`;
}

const radixPythonCode = [
  'def radix_sort(arr):',
  '    hi, exp = max(arr), 1',
  '    # 按个位(1)、十位(10)、百位(100)... 逐位分桶',
  '    while hi // exp > 0:',
  '        buckets = [[] for _ in range(10)]',
  '        # 1. 按当前数位放入 0~9 号桶',
  '        for num in arr:',
  '            digit = (num // exp) % 10',
  '            buckets[digit].append(num)',
  '        # 2. 按 0~9 顺序从桶中倒回原数组',
  '        idx = 0',
  '        for b in buckets:',
  '            for num in b:',
  '                arr[idx] = num',
  '                idx += 1',
  '        exp *= 10',
].join('\n');

const radixGoCode = [
  'func radixSort(arr []int) {',
  '    hi := maxVal(arr)',
  '    // 按个位(1)、十位(10)、百位(100)... 逐位分桶',
  '    for exp := 1; hi/exp > 0; exp *= 10 {',
  '        var buckets [10][]int',
  '        // 1. 按当前数位放入 0~9 号桶',
  '        for _, num := range arr {',
  '            digit := (num / exp) % 10',
  '            buckets[digit] = append(buckets[digit], num)',
  '        }',
  '        // 2. 按 0~9 顺序从桶中倒回原数组',
  '        idx := 0',
  '        for d := 0; d < 10; d++ {',
  '            for _, num := range buckets[d] {',
  '                arr[idx] = num',
  '                idx++',
  '            }',
  '        }',
  '    }',
  '}',
].join('\n');

export const radixSortAlgo = {
  id: 'radix',
  name: '基数排序',
  enName: 'Radix Sort',
  category: 'sort',
  subCategory: '线性非比较排序',
  viewType: 'bars',
  defaultData: [170, 45, 75, 90, 802, 24, 2, 66],
  analogy: '📮 像邮局按邮编分拣信件：先按个位数分进 0~9 十个信箱再按序收回，再按十位分一次、百位分一次，分完所有位就自然有序！',
  steps: [
    '准备 0~9 共十个桶，从最低位（个位）开始处理',
    '按当前数位把每个数字放进对应编号的桶里',
    '从 0 号桶到 9 号桶依次倒回数组，继续处理更高一位直到最高位',
  ],
  complexity: {
    avg: 'O(d · (n + k))',
    worst: 'O(d · (n + k))',
    best: 'O(d · (n + k))',
    space: 'O(n + k)',
    stable: true,
    note: 'd 为最大位数、k=10；适合固定长度的整数、手机号、日期字符串排序',
  },
  javaCode: radixJavaCode,
  code: { java: radixJavaCode, python: radixPythonCode, go: radixGoCode },
  langLines: {
    python: { 1: 1, 2: 2, 4: 4, 10: 9, 15: 14, 18: 16 },
    go: { 1: 1, 2: 2, 4: 4, 10: 9, 15: 15, 18: 20 },
  },
  prepareInput(input) {
    const hasNeg = input.some((v) => v < 0);
    if (hasNeg) {
      return {
        data: input.map((v) => Math.abs(v)),
        notice: '基数排序演示默认处理非负整数，已自动对负数取绝对值。',
      };
    }
    return { data: [...input], notice: '' };
  },
  generateFrames(input) {
    const arr = input.map((v) => Math.abs(v));
    const n = arr.length;
    const frames = [];
    let swaps = 0;

    if (n <= 1) {
      frames.push(makeFrame(arr, {
        action: 'info',
        badge: '开始',
        desc: '元素数量不足 2 个，无需分桶',
        line: 1,
      }));
      frames.push(makeFrame(arr, {
        action: 'done',
        badge: '完成',
        desc: '数组已有序，基数排序完成！',
        line: 18,
        sorted: rangeIdx(0, n - 1),
      }));
      return frames;
    }

    const max = Math.max(...arr);
    const cloneBuckets = (b) => b.map((list) => [...list]);

    frames.push(makeFrame(arr, {
      action: 'info',
      badge: '开始',
      desc: `最大值是 ${max}，将按个位 → 十位 → 更高位依次分桶排序`,
      line: 2,
      aux: {
        type: 'radix',
        exp: 1,
        digitName: '个位',
        buckets: Array.from({ length: 10 }, () => []),
        activeBucket: -1,
      },
      comparisons: 0,
      swaps,
    }));

    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
      const digitName = getDigitName(exp);
      const buckets = Array.from({ length: 10 }, () => []);

      frames.push(makeFrame(arr, {
        action: 'info',
        badge: `按${digitName}`,
        desc: `开始本轮分桶：关注每个数的【${digitName}】(exp = ${exp})`,
        line: 4,
        aux: { type: 'radix', exp, digitName, buckets: cloneBuckets(buckets), activeBucket: -1 },
        comparisons: 0,
        swaps,
      }));

      // 1. 分配进桶
      for (let i = 0; i < n; i++) {
        const num = arr[i];
        const digit = Math.floor(num / exp) % 10;
        buckets[digit].push(num);
        frames.push(makeFrame(arr, {
          action: 'bucket',
          badge: '入桶',
          desc: `${num} 的${digitName}是 ${digit}，放入 [${digit}] 号桶`,
          line: 10,
          active: [i],
          pointers: { [i]: `位=${digit}` },
          aux: { type: 'radix', exp, digitName, buckets: cloneBuckets(buckets), activeBucket: digit },
          comparisons: 0,
          swaps,
        }));
      }

      // 2. 按 0~9 顺序收集回数组
      let idx = 0;
      for (let d = 0; d < 10; d++) {
        while (buckets[d].length > 0) {
          const num = buckets[d].shift();
          arr[idx] = num;
          swaps++;
          frames.push(makeFrame(arr, {
            action: 'overwrite',
            badge: '出桶',
            desc: `从 [${d}] 号桶取出 ${num}，写回 arr[${idx}]`,
            line: 15,
            swapping: [idx],
            group: rangeIdx(0, idx - 1),
            pointers: { [idx]: '写回' },
            aux: { type: 'radix', exp, digitName, buckets: cloneBuckets(buckets), activeBucket: d },
            comparisons: 0,
            swaps,
          }));
          idx++;
        }
      }
    }

    frames.push(makeFrame(arr, {
      action: 'done',
      badge: '完成',
      desc: `基数排序完成！全程 0 次元素比较，共移动 ${swaps} 次`,
      line: 18,
      sorted: rangeIdx(0, n - 1),
      aux: {
        type: 'radix',
        exp: 1,
        digitName: '全部完成',
        buckets: Array.from({ length: 10 }, () => []),
        activeBucket: -1,
      },
      comparisons: 0,
      swaps,
    }));

    return frames;
  },
};
