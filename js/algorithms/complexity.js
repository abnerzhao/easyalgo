// 复杂度分析：Big-O 增长趋势对比动画

const bigOJava = [
  '// 常见时间复杂度对应的代码形态',
  'int a = arr[0];                          // O(1)',
  'for (int i = 1; i < n; i *= 2) ops++;    // O(log n)',
  'for (int i = 0; i < n; i++) ops++;       // O(n)',
  'Arrays.sort(arr);                        // O(n log n)',
  'for (int i=0; i<n; i++)',
  '    for (int j=0; j<n; j++) ops++;       // O(n²)',
  'int fib(int n) { return fib(n-1)+fib(n-2); } // O(2ⁿ)',
].join('\n');

const bigOPython = [
  '# 常见时间复杂度对应的代码形态',
  'a = arr[0]                           # O(1)',
  'i = 1',
  'while i < n: i *= 2                  # O(log n)',
  'for x in arr: ops += 1               # O(n)',
  'arr.sort()                           # O(n log n)',
  'for i in range(n):',
  '    for j in range(n): ops += 1      # O(n²)',
  'fib = lambda n: n if n<2 else fib(n-1)+fib(n-2) # O(2ⁿ)',
].join('\n');

const bigOGo = [
  '// 常见时间复杂度对应的代码形态',
  'a := arr[0]                          // O(1)',
  'for i := 1; i < n; i *= 2 { ops++ }  // O(log n)',
  'for i := 0; i < n; i++ { ops++ }     // O(n)',
  'slices.Sort(arr)                     // O(n log n)',
  'for i := 0; i < n; i++ {',
  '    for j := 0; j < n; j++ { ops++ } // O(n²)',
  '}',
  '// 指数递归 fib(n-1) + fib(n-2)     // O(2ⁿ)',
].join('\n');

export const bigOGrowthAlgo = {
  id: 'big-o-growth',
  name: 'Big-O 增长趋势对比',
  enName: 'Big-O Complexity',
  category: 'complexity',
  tag: '图解对比',
  viewType: 'big-o',
  analogy: '🚀 当数据量 n 从 2 翻倍涨到 32，O(log n) 像蜗牛一样几乎不动，O(n) 平稳前进，而 O(n²) 和 O(2ⁿ) 会像火箭一样瞬间冲出天际！',
  steps: [
    '观察 n = 2, 4, 8, 16, 32 逐步翻倍时，6 种复杂度的操作次数变化',
    '小规模（n ≤ 4）时各种算法差距不大，但规模稍大就会天差地别',
    '写业务与刷题时，尽量把 O(n²) 优化到 O(n log n) 或 O(n)',
  ],
  complexity: {
    avg: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)',
    space: '时间与空间常可互换',
    note: '一般在线评测 1 秒约执行 10⁷~10⁸ 次基本操作，据此可反推需要的复杂度级别',
  },
  code: { java: bigOJava, python: bigOPython, go: bigOGo },
  lineMap: {
    n2: { java: 2, python: 2, go: 2 },
    n4: { java: 3, python: 4, go: 3 },
    n8: { java: 4, python: 5, go: 4 },
    n16: { java: 7, python: 8, go: 7 },
    n32: { java: 8, python: 9, go: 9 },
  },
  generateFrames() {
    const scales = [
      { n: 2, step: 'n2', badge: 'n = 2', desc: '输入规模很小（n = 2）：6 种复杂度几乎没有差距，都在个位数步数内完成' },
      { n: 4, step: 'n4', badge: 'n = 4', desc: '规模翻倍（n = 4）：O(n²) 和 O(2ⁿ) 已经开始拉开身位（16 步 vs O(log n) 仅 2 步）' },
      { n: 8, step: 'n8', badge: 'n = 8', desc: '规模 n = 8：O(2ⁿ) 飙到 256 步！而 O(n) 仅 8 步、O(log n) 仅 3 步' },
      { n: 16, step: 'n16', badge: 'n = 16', desc: '规模 n = 16：O(n²)=256 步，O(2ⁿ) 暴涨到 65,536 步，指数级彻底爆炸！' },
      { n: 32, step: 'n32', badge: 'n = 32', desc: '规模 n = 32：O(log n) 仅 5 步，O(n log n)=160 步，而 O(2ⁿ) 达到惊人的 42.9 亿步！' },
    ];

    return scales.map((s, idx) => {
      const n = s.n;
      const logN = Math.round(Math.log2(n));
      const metrics = [
        { label: 'O(1)', val: 1, color: 'var(--sorted)' },
        { label: 'O(log n)', val: logN, color: 'var(--group)' },
        { label: 'O(n)', val: n, color: 'var(--primary)' },
        { label: 'O(n log n)', val: n * logN, color: 'var(--pivot)' },
        { label: 'O(n²)', val: n * n, color: 'var(--comparing)' },
        { label: 'O(2ⁿ)', val: Math.pow(2, n), color: 'var(--swapping)' },
      ];
      return {
        action: idx === scales.length - 1 ? 'done' : 'pivot',
        badge: s.badge,
        desc: s.desc,
        step: s.step,
        stats: { primaryLabel: '输入规模 n', primaryVal: n },
        view: {
          type: 'big-o',
          n,
          metrics,
        },
      };
    });
  },
};
