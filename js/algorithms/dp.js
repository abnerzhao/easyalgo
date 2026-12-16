// 动态规划：爬楼梯 (LC 70)、零钱兑换 (LC 322)、0-1 背包

// ============================================================
// 1. LC 70. 爬楼梯 (Climbing Stairs)
// ============================================================
const climbJava = [
  'int climbStairs(int n) {',
  '    int[] dp = new int[n + 1];',
  '    dp[0] = 1; dp[1] = 1; // 初始边界',
  '    for (int i = 2; i <= n; i++) {',
  '        // 到第 i 阶：要么从 i-1 跨 1 步，要么从 i-2 跨 2 步',
  '        dp[i] = dp[i - 1] + dp[i - 2];',
  '    }',
  '    return dp[n];',
  '}',
].join('\n');

const climbPython = [
  'def climb_stairs(n):',
  '    dp = [0] * (n + 1)',
  '    dp[0], dp[1] = 1, 1  # 初始边界',
  '    for i in range(2, n + 1):',
  '        # 从 i-1 跨 1 步 或 从 i-2 跨 2 步',
  '        dp[i] = dp[i - 1] + dp[i - 2]',
  '    return dp[n]',
].join('\n');

const climbGo = [
  'func climbStairs(n int) int {',
  '    dp := make([]int, n+1)',
  '    dp[0], dp[1] = 1, 1 // 初始边界',
  '    for i := 2; i <= n; i++ {',
  '        dp[i] = dp[i-1] + dp[i-2]',
  '    }',
  '    return dp[n]',
  '}',
].join('\n');

export const climbingStairsAlgo = {
  id: 'climbing-stairs',
  name: '爬楼梯',
  enName: 'Climbing Stairs',
  category: 'dp',
  tag: 'LC 70',
  viewType: 'dp1d',
  analogy: '🪜 每次只能爬 1 阶或 2 阶：想站上第 i 阶，最后一步要么是从第 i-1 阶跨上来，要么是从第 i-2 阶跳上来，把两者的走法数相加就行！',
  steps: [
    '定义状态：dp[i] 表示爬到第 i 阶楼梯的不同方法总数',
    '初始化边界：dp[0] = 1（原地不动算 1 种），dp[1] = 1',
    '状态转移：从 i = 2 依次算到 n，每格等于前两格之和 dp[i-1] + dp[i-2]',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(n)',
    note: '动态规划入门第一题（LC 70）；也可用两个变量把空间压缩到 O(1)',
  },
  code: { java: climbJava, python: climbPython, go: climbGo },
  lineMap: {
    init: { java: 3, python: 3, go: 3 },
    trans: { java: 6, python: 6, go: 5 },
    done: { java: 8, python: 7, go: 7 },
  },
  generateFrames() {
    const n = 6;
    const dp = Array(n + 1).fill(null);
    dp[0] = 1;
    dp[1] = 1;
    const frames = [];

    frames.push({
      action: 'info',
      badge: '初始化',
      desc: `目标求爬到第 ${n} 阶的方法数，先初始化 dp[0] = 1, dp[1] = 1`,
      step: 'init',
      stats: { primaryLabel: '目标阶数', primaryVal: n },
      view: {
        type: 'dp1d',
        title: 'dp[i] = 到达第 i 阶的方法数',
        dp: [...dp],
        activeIdx: -1,
        fromIndices: [],
        formula: 'dp[0] = 1, dp[1] = 1',
      },
    });

    for (let i = 2; i <= n; i++) {
      dp[i] = dp[i - 1] + dp[i - 2];
      frames.push({
        action: 'pivot',
        badge: `计算 dp[${i}]`,
        desc: `dp[${i}] = dp[${i - 1}](${dp[i - 1]}) + dp[${i - 2}](${dp[i - 2]}) = ${dp[i]}`,
        step: 'trans',
        stats: { primaryLabel: `dp[${i}]`, primaryVal: dp[i] },
        view: {
          type: 'dp1d',
          title: 'dp[i] = 到达第 i 阶的方法数',
          dp: [...dp],
          activeIdx: i,
          fromIndices: [i - 1, i - 2],
          formula: `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}`,
        },
      });
    }

    frames.push({
      action: 'done',
      badge: '完成',
      desc: `计算完成！爬到第 ${n} 阶共有 dp[${n}] = ${dp[n]} 种不同走法`,
      step: 'done',
      stats: { primaryLabel: '最终答案', primaryVal: dp[n] },
      view: {
        type: 'dp1d',
        title: 'dp[i] = 到达第 i 阶的方法数',
        dp: [...dp],
        activeIdx: n,
        fromIndices: [],
        formula: `答案：dp[${n}] = ${dp[n]}`,
      },
    });

    return frames;
  },
};

// ============================================================
// 2. LC 322. 零钱兑换 (Coin Change)
// ============================================================
const coinJava = [
  'int coinChange(int[] coins, int amount) {',
  '    int[] dp = new int[amount + 1];',
  '    Arrays.fill(dp, amount + 1); // 用大数表示暂不可达',
  '    dp[0] = 0;                   // 凑 0 元需要 0 枚硬币',
  '    for (int i = 1; i <= amount; i++) {',
  '        for (int c : coins) {',
  '            if (i >= c) {',
  '                dp[i] = Math.min(dp[i], dp[i - c] + 1);',
  '            }',
  '        }',
  '    }',
  '    return dp[amount] > amount ? -1 : dp[amount];',
  '}',
].join('\n');

const coinPython = [
  'def coin_change(coins, amount):',
  '    dp = [float("inf")] * (amount + 1)',
  '    dp[0] = 0  # 凑 0 元需要 0 枚硬币',
  '    for i in range(1, amount + 1):',
  '        for c in coins:',
  '            if i >= c:',
  '                dp[i] = min(dp[i], dp[i - c] + 1)',
  '    return -1 if dp[amount] == float("inf") else dp[amount]',
].join('\n');

const coinGo = [
  'func coinChange(coins []int, amount int) int {',
  '    dp := make([]int, amount+1)',
  '    for i := 1; i <= amount; i++ { dp[i] = amount + 1 }',
  '    dp[0] = 0 // 凑 0 元需要 0 枚硬币',
  '    for i := 1; i <= amount; i++ {',
  '        for _, c := range coins {',
  '            if i >= c && dp[i-c]+1 < dp[i] {',
  '                dp[i] = dp[i-c] + 1',
  '            }',
  '        }',
  '    }',
  '    if dp[amount] > amount { return -1 }',
  '    return dp[amount]',
  '}',
].join('\n');

export const coinChangeAlgo = {
  id: 'coin-change',
  name: '零钱兑换',
  enName: 'Coin Change',
  category: 'dp',
  tag: 'LC 322',
  viewType: 'dp1d',
  analogy: '🪙 有 [1, 2, 5] 三种硬币凑 11 元：从小到大把凑 1 元、2 元…11 元的最少硬币数填成表，凑 i 元只需看“最后拿 1/2/5 元”哪种最省！',
  steps: [
    '定义 dp[i] = 凑出金额 i 所需的最少硬币数，初始化 dp[0] = 0，其余为 ∞',
    '从金额 1 算到 11，尝试每一枚面值 c ≤ i 的硬币',
    '状态转移：dp[i] = min(dp[i], dp[i - c] + 1)，最后取 dp[11]',
  ],
  complexity: {
    avg: 'O(amount · k)',
    space: 'O(amount)',
    note: 'LeetCode 322 最高频 DP 面试题之一（完全背包求最值模板）',
  },
  code: { java: coinJava, python: coinPython, go: coinGo },
  lineMap: {
    init: { java: 4, python: 3, go: 4 },
    tryCoin: { java: 8, python: 7, go: 8 },
    done: { java: 12, python: 8, go: 13 },
  },
  generateFrames() {
    const coins = [1, 2, 5];
    const amount = 11;
    const INF = 99;
    const dp = Array(amount + 1).fill(INF);
    dp[0] = 0;
    const frames = [];

    const fmt = () => dp.map((v) => (v >= INF ? '∞' : v));

    frames.push({
      action: 'info',
      badge: '初始化',
      desc: `硬币面值 [${coins.join(', ')}]，目标凑出 ${amount} 元。初始化 dp[0] = 0，其余为 ∞`,
      step: 'init',
      stats: { primaryLabel: '目标金额', primaryVal: amount },
      view: {
        type: 'dp1d',
        title: `硬币 [${coins.join(', ')}] ｜ dp[i] = 凑齐 i 元的最少硬币数`,
        dp: fmt(),
        activeIdx: 0,
        fromIndices: [],
        formula: 'dp[0] = 0，开始从小金额往大金额递推',
      },
    });

    for (let i = 1; i <= amount; i++) {
      let bestCoin = -1;
      for (const c of coins) {
        if (i >= c && dp[i - c] + 1 < dp[i]) {
          dp[i] = dp[i - c] + 1;
          bestCoin = c;
        }
      }
      frames.push({
        action: 'pivot',
        badge: `凑 ${i} 元`,
        desc: `凑 ${i} 元最优选择：用一枚 ${bestCoin} 元 + 凑 ${i - bestCoin} 元(${dp[i - bestCoin]}枚) = ${dp[i]} 枚`,
        step: 'tryCoin',
        stats: { primaryLabel: `dp[${i}]`, primaryVal: dp[i] },
        view: {
          type: 'dp1d',
          title: `硬币 [${coins.join(', ')}] ｜ dp[i] = 凑齐 i 元的最少硬币数`,
          dp: fmt(),
          activeIdx: i,
          fromIndices: bestCoin > 0 ? [i - bestCoin] : [],
          formula: `dp[${i}] = dp[${i - bestCoin}] + 1（选面值 ${bestCoin}）= ${dp[i]} 枚`,
        },
      });
    }

    frames.push({
      action: 'done',
      badge: '完成',
      desc: `最少需要 dp[${amount}] = ${dp[amount]} 枚硬币（5 + 5 + 1 = 11）！`,
      step: 'done',
      stats: { primaryLabel: '最少硬币', primaryVal: dp[amount] },
      view: {
        type: 'dp1d',
        title: `硬币 [${coins.join(', ')}] ｜ dp[i] = 凑齐 i 元的最少硬币数`,
        dp: fmt(),
        activeIdx: amount,
        fromIndices: [],
        formula: `最终答案：dp[${amount}] = ${dp[amount]} 枚`,
      },
    });

    return frames;
  },
};

// ============================================================
// 3. 0-1 背包问题 (0-1 Knapsack)
// ============================================================
const knapJava = [
  'int knapsack(int[] w, int[] v, int W) {',
  '    int[][] dp = new int[n + 1][W + 1];',
  '    for (int i = 1; i <= n; i++) {',
  '        for (int c = 1; c <= W; c++) {',
  '            dp[i][c] = dp[i - 1][c]; // 1. 不装第 i 件物品',
  '            if (c >= w[i - 1]) {     // 2. 装得下，比较装与不装谁更值钱',
  '                dp[i][c] = Math.max(dp[i][c], dp[i - 1][c - w[i - 1]] + v[i - 1]);',
  '            }',
  '        }',
  '    }',
  '    return dp[n][W];',
  '}',
].join('\n');

const knapPython = [
  'def knapsack(w, v, W):',
  '    dp = [[0] * (W + 1) for _ in range(len(w) + 1)]',
  '    for i in range(1, len(w) + 1):',
  '        for c in range(1, W + 1):',
  '            dp[i][c] = dp[i - 1][c]  # 1. 不装第 i 件',
  '            if c >= w[i - 1]:        # 2. 装得下就对比价值',
  '                dp[i][c] = max(dp[i][c], dp[i - 1][c - w[i - 1]] + v[i - 1])',
  '    return dp[len(w)][W]',
].join('\n');

const knapGo = [
  'func knapsack(w, v []int, W int) int {',
  '    dp := make([][]int, len(w)+1)',
  '    for i := range dp { dp[i] = make([]int, W+1) }',
  '    for i := 1; i <= len(w); i++ {',
  '        for c := 1; c <= W; c++ {',
  '            dp[i][c] = dp[i-1][c] // 1. 不装第 i 件',
  '            if c >= w[i-1] && dp[i-1][c-w[i-1]]+v[i-1] > dp[i][c] {',
  '                dp[i][c] = dp[i-1][c-w[i-1]] + v[i-1]',
  '            }',
  '        }',
  '    }',
  '    return dp[len(w)][W]',
  '}',
].join('\n');

export const knapsack01Algo = {
  id: 'knapsack-01',
  name: '0-1 背包问题',
  enName: '0-1 Knapsack',
  category: 'dp',
  tag: '二维 DP',
  viewType: 'dp2d',
  analogy: '🎒 背包承重有限，每件宝物只能“选(1)或不选(0)”：面对第 i 件物品，只需拿“不装它（看正上方格子）”和“腾出空间装它（看左上方格子+价值）”PK，谁贵选谁！',
  steps: [
    '定义 dp[i][c] = 前 i 件物品放进容量 c 的背包能获得的最大价值',
    '如果背包放不下当前物品，直接继承正上方 dp[i-1][c]',
    '放得下就在「不装 dp[i-1][c]」与「装 dp[i-1][c-w]+v」中取最大值',
  ],
  complexity: {
    avg: 'O(n · W)',
    space: 'O(n · W)',
    note: '二维 DP 镇山之宝；LC 416 分割等和子集、LC 494 目标和均为其变体',
  },
  code: { java: knapJava, python: knapPython, go: knapGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    skip: { java: 5, python: 5, go: 6 },
    pick: { java: 7, python: 7, go: 8 },
    done: { java: 11, python: 8, go: 12 },
  },
  generateFrames() {
    const items = [
      { name: '物品1', w: 2, v: 3 },
      { name: '物品2', w: 3, v: 4 },
      { name: '物品3', w: 4, v: 5 },
    ];
    const W = 5;
    const n = items.length;
    const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
    const filled = Array.from({ length: n + 1 }, (_, r) =>
      Array.from({ length: W + 1 }, (_, c) => r === 0 || c === 0)
    );
    const frames = [];

    const cloneDp = () => dp.map((row, r) => row.map((val, c) => (filled[r][c] ? val : null)));

    frames.push({
      action: 'info',
      badge: '初始化',
      desc: `3 件物品、背包最大承重 ${W}，初始化第 0 行和第 0 列全为 0`,
      step: 'init',
      stats: { primaryLabel: '当前最大价值', primaryVal: 0 },
      view: {
        type: 'dp2d',
        items,
        W,
        dp: cloneDp(),
        cur: null,
        fromSkip: null,
        fromPick: null,
        formula: '准备逐行填表计算 dp[i][c]',
      },
    });

    for (let i = 1; i <= n; i++) {
      const it = items[i - 1];
      for (let c = 1; c <= W; c++) {
        const skipVal = dp[i - 1][c];
        filled[i][c] = true;
        if (c < it.w) {
          dp[i][c] = skipVal;
          frames.push({
            action: 'compare',
            badge: '放不下',
            desc: `${it.name}(重${it.w}) > 容量 ${c}，继承正上方 dp[${i - 1}][${c}] = ${skipVal}`,
            step: 'skip',
            stats: { primaryLabel: `dp[${i}][${c}]`, primaryVal: dp[i][c] },
            view: {
              type: 'dp2d',
              items,
              W,
              dp: cloneDp(),
              cur: [i, c],
              fromSkip: [i - 1, c],
              fromPick: null,
              formula: `容量 ${c} < 重 ${it.w} → dp[${i}][${c}] = dp[${i - 1}][${c}] = ${skipVal}`,
            },
          });
        } else {
          const pickVal = dp[i - 1][c - it.w] + it.v;
          dp[i][c] = Math.max(skipVal, pickVal);
          const chosePick = pickVal > skipVal;
          frames.push({
            action: chosePick ? 'sorted' : 'pivot',
            badge: chosePick ? '选择装入' : '不装更优',
            desc: `容量 ${c}：不装=${skipVal} vs 装${it.name}=${dp[i - 1][c - it.w]}+${it.v}=${pickVal} → 取 ${dp[i][c]}`,
            step: 'pick',
            stats: { primaryLabel: `dp[${i}][${c}]`, primaryVal: dp[i][c] },
            view: {
              type: 'dp2d',
              items,
              W,
              dp: cloneDp(),
              cur: [i, c],
              fromSkip: [i - 1, c],
              fromPick: [i - 1, c - it.w],
              formula: `max(不装 ${skipVal}, 装 ${dp[i - 1][c - it.w]} + ${it.v}) = ${dp[i][c]}`,
            },
          });
        }
      }
    }

    frames.push({
      action: 'done',
      badge: '填表完成',
      desc: `承重 ${W} 背包最大总价值为 dp[${n}][${W}] = ${dp[n][W]}（装物品1 + 物品2）！`,
      step: 'done',
      stats: { primaryLabel: '最大价值', primaryVal: dp[n][W] },
      view: {
        type: 'dp2d',
        items,
        W,
        dp: cloneDp(),
        cur: [n, W],
        fromSkip: null,
        fromPick: null,
        formula: `最终答案：dp[${n}][${W}] = ${dp[n][W]}`,
      },
    });

    return frames;
  },
};

// ============================================================
// 4. LC 198. 打家劫舍 (House Robber)
// ============================================================
const robJava = [
  'int rob(int[] nums) {',
  '    int n = nums.length;',
  '    int[] dp = new int[n];',
  '    dp[0] = nums[0];',
  '    dp[1] = Math.max(nums[0], nums[1]);',
  '    for (int i = 2; i < n; i++) {',
  '        // 不偷第 i 间: dp[i-1]  vs  偷第 i 间: dp[i-2] + nums[i]',
  '        dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i]);',
  '    }',
  '    return dp[n - 1];',
  '}',
].join('\n');

const robPython = [
  'def rob(nums):',
  '    dp = [0] * len(nums)',
  '    dp[0] = nums[0]',
  '    dp[1] = max(nums[0], nums[1])',
  '    for i in range(2, len(nums)):',
  '        # 不偷第 i 间 vs 偷第 i 间',
  '        dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])',
  '    return dp[-1]',
].join('\n');

const robGo = [
  'func rob(nums []int) int {',
  '    dp := make([]int, len(nums))',
  '    dp[0] = nums[0]',
  '    dp[1] = max(nums[0], nums[1])',
  '    for i := 2; i < len(nums); i++ {',
  '        // 不偷第 i 间 vs 偷第 i 间',
  '        dp[i] = max(dp[i-1], dp[i-2]+nums[i])',
  '    }',
  '    return dp[len(nums)-1]',
  '}',
].join('\n');

export const houseRobberAlgo = {
  id: 'house-robber',
  name: '打家劫舍',
  enName: 'House Robber',
  category: 'dp',
  tag: 'LC 198',
  viewType: 'dp1d',
  analogy: '🏠 相邻两家装了联动报警器不能连着偷：走到第 i 家门口只有 2 个念头——“跳过不偷（保住前 i-1 家最大收益）”或“偷这家（拿前 i-2 家收益 + 本家现金）”，谁多选谁！',
  steps: [
    '定义 dp[i] = 考虑前 0..i 间房屋能偷到的最高金额',
    '初始化：dp[0] = nums[0]，dp[1] = max(nums[0], nums[1])',
    '递推：dp[i] = max(dp[i-1], dp[i-2] + nums[i])，取末尾 dp[n-1]',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(n)',
    note: 'LeetCode 198 选或不选型 1D DP 标杆题（空间可优化为 O(1)）',
  },
  code: { java: robJava, python: robPython, go: robGo },
  lineMap: {
    init: { java: 5, python: 4, go: 4 },
    trans: { java: 8, python: 7, go: 7 },
    done: { java: 10, python: 8, go: 9 },
  },
  generateFrames() {
    const nums = [2, 7, 9, 3, 1];
    const n = nums.length;
    const dp = Array(n).fill(null);
    dp[0] = nums[0];
    dp[1] = Math.max(nums[0], nums[1]);
    const frames = [];

    const title = `各房屋现金：[${nums.join(', ')}] ｜ dp[i] = 前 0..i 间最高金额`;

    frames.push({
      action: 'info',
      badge: '初始化',
      desc: `第 0 间现金 ${nums[0]} → dp[0]=${dp[0]}；前 2 间取较大 → dp[1]=max(${nums[0]},${nums[1]})=${dp[1]}`,
      step: 'init',
      stats: { primaryLabel: '最高金额', primaryVal: dp[1] },
      view: {
        type: 'dp1d',
        title,
        dp: [...dp],
        activeIdx: 1,
        fromIndices: [0],
        formula: `dp[0] = ${dp[0]}, dp[1] = max(${nums[0]}, ${nums[1]}) = ${dp[1]}`,
      },
    });

    for (let i = 2; i < n; i++) {
      const skip = dp[i - 1];
      const take = dp[i - 2] + nums[i];
      dp[i] = Math.max(skip, take);
      const choseTake = take > skip;
      frames.push({
        action: choseTake ? 'sorted' : 'pivot',
        badge: choseTake ? `偷第 ${i} 间` : `跳过第 ${i} 间`,
        desc: `第 ${i} 间现金 ${nums[i]}：不偷=${skip} vs 偷=${dp[i - 2]}+${nums[i]}=${take} → dp[${i}]=${dp[i]}`,
        step: 'trans',
        stats: { primaryLabel: `dp[${i}]`, primaryVal: dp[i] },
        view: {
          type: 'dp1d',
          title,
          dp: [...dp],
          activeIdx: i,
          fromIndices: [i - 1, i - 2],
          formula: `dp[${i}] = max(不偷 ${skip}, 偷 ${dp[i - 2]} + ${nums[i]}) = ${dp[i]}`,
        },
      });
    }

    frames.push({
      action: 'done',
      badge: '完成',
      desc: `最高可偷得金额 dp[${n - 1}] = ${dp[n - 1]}（偷第 0、2、4 间：2 + 9 + 1 = 12）！`,
      step: 'done',
      stats: { primaryLabel: '最高金额', primaryVal: dp[n - 1] },
      view: {
        type: 'dp1d',
        title,
        dp: [...dp],
        activeIdx: n - 1,
        fromIndices: [],
        formula: `最终答案：dp[${n - 1}] = ${dp[n - 1]}`,
      },
    });

    return frames;
  },
};

// ============================================================
// 5. LC 300. 最长递增子序列 (LIS)
// ============================================================
const lisJava = [
  'int lengthOfLIS(int[] nums) {',
  '    int[] dp = new int[nums.length];',
  '    Arrays.fill(dp, 1); // 每个数单独都能构成长度 1 的递增序列',
  '    int ans = 1;',
  '    for (int i = 1; i < nums.length; i++) {',
  '        for (int j = 0; j < i; j++) {',
  '            if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);',
  '        }',
  '        ans = Math.max(ans, dp[i]);',
  '    }',
  '    return ans;',
  '}',
].join('\n');

const lisPython = [
  'def length_of_lis(nums):',
  '    dp = [1] * len(nums)  # 每个数至少构成长度 1',
  '    for i in range(1, len(nums)):',
  '        for j in range(i):',
  '            if nums[j] < nums[i]:',
  '                dp[i] = max(dp[i], dp[j] + 1)',
  '    return max(dp)',
].join('\n');

const lisGo = [
  'func lengthOfLIS(nums []int) int {',
  '    dp := make([]int, len(nums))',
  '    ans := 1',
  '    for i := range nums {',
  '        dp[i] = 1',
  '        for j := 0; j < i; j++ {',
  '            if nums[j] < nums[i] && dp[j]+1 > dp[i] { dp[i] = dp[j] + 1 }',
  '        }',
  '        if dp[i] > ans { ans = dp[i] }',
  '    }',
  '    return ans',
  '}',
].join('\n');

export const lisDpAlgo = {
  id: 'lis-dp',
  name: '最长递增子序列（LIS）',
  enName: 'Longest Increasing Subseq',
  category: 'dp',
  tag: 'LC 300',
  viewType: 'dp1d',
  analogy: '📈 像接龙排队：每个数字回头找前面所有“比自己小”的数字，看接在谁后面队伍最长，就在它长度上 +1！',
  steps: [
    '定义 dp[i] = 以 nums[i] 结尾的最长严格递增子序列长度，初始全为 1',
    '对于每个 i，回头扫描所有 j < i：只要 nums[j] < nums[i]，就能接在后面变成 dp[j] + 1',
    '所有 dp[i] 中的最大值即为全局最长递增子序列长度',
  ],
  complexity: {
    avg: 'O(n²)',
    space: 'O(n)',
    note: '子序列类 DP 必考母题（LC 300；进阶配合贪心+二分可优化到 O(n log n)）',
  },
  code: { java: lisJava, python: lisPython, go: lisGo },
  lineMap: {
    init: { java: 3, python: 2, go: 5 },
    trans: { java: 7, python: 6, go: 7 },
    done: { java: 11, python: 7, go: 11 },
  },
  generateFrames() {
    const nums = [10, 9, 2, 5, 3, 7, 101, 18];
    const dp = Array(nums.length).fill(1);
    let ans = 1;
    const frames = [];
    const title = `原数组 [${nums.join(', ')}] ｜ dp[i] = 以 nums[i] 结尾的 LIS 长度`;

    frames.push({
      action: 'info',
      badge: '初始化全 1',
      desc: '每个数字本身都构成长度为 1 的子序列，初始化 dp 全为 1',
      step: 'init',
      stats: { primaryLabel: '当前最长', primaryVal: 1 },
      view: { type: 'dp1d', title, dp: [...dp], activeIdx: -1, fromIndices: [], formula: 'dp[i] 初始全为 1' },
    });

    for (let i = 1; i < nums.length; i++) {
      let bestJ = -1;
      for (let j = 0; j < i; j++) {
        if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
          dp[i] = dp[j] + 1;
          bestJ = j;
        }
      }
      if (dp[i] > ans) ans = dp[i];
      frames.push({
        action: bestJ >= 0 ? 'sorted' : 'compare',
        badge: `dp[${i}] = ${dp[i]}`,
        desc:
          bestJ >= 0
            ? `nums[${i}]=${nums[i]} 接在 nums[${bestJ}]=${nums[bestJ]} 后最长：dp[${i}] = dp[${bestJ}] + 1 = ${dp[i]}`
            : `nums[${i}]=${nums[i]} 前面没有更小的数，保持 dp[${i}] = 1`,
        step: 'trans',
        stats: { primaryLabel: '当前最长', primaryVal: ans },
        view: {
          type: 'dp1d',
          title,
          dp: [...dp],
          activeIdx: i,
          fromIndices: bestJ >= 0 ? [bestJ] : [],
          formula: bestJ >= 0 ? `nums[${bestJ}](${nums[bestJ]}) < nums[${i}](${nums[i]}) → dp[${i}] = ${dp[i]}` : `无更小前驱 → dp[${i}] = 1`,
        },
      });
    }

    frames.push({
      action: 'done',
      badge: '计算完成',
      desc: `最长递增子序列长度为 ${ans}（例如 [2, 3, 7, 101] 或 [2, 3, 7, 18]）！`,
      step: 'done',
      stats: { primaryLabel: 'LIS 长度', primaryVal: ans },
      view: { type: 'dp1d', title, dp: [...dp], activeIdx: 6, fromIndices: [], formula: `最终答案：max(dp) = ${ans}` },
    });
    return frames;
  },
};

// ============================================================
// 6. LC 72. 编辑距离 (Edit Distance)
// ============================================================
const edJava = [
  'int minDistance(String s1, String s2) {',
  '    int[][] dp = new int[m + 1][n + 1];',
  '    for (int i = 0; i <= m; i++) dp[i][0] = i; // 删除 i 次',
  '    for (int j = 0; j <= n; j++) dp[0][j] = j; // 插入 j 次',
  '    for (int i = 1; i <= m; i++) {',
  '        for (int j = 1; j <= n; j++) {',
  '            if (s1.charAt(i-1) == s2.charAt(j-1)) dp[i][j] = dp[i-1][j-1]; // 字符相同，0 代价',
  '            else dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]); // 删/插/改',
  '        }',
  '    }',
  '    return dp[m][n];',
  '}',
].join('\n');

const edPython = [
  'def min_distance(s1, s2):',
  '    dp = [[0] * (n + 1) for _ in range(m + 1)]',
  '    for i in range(m + 1): dp[i][0] = i',
  '    for j in range(n + 1): dp[0][j] = j',
  '    for i in range(1, m + 1):',
  '        for j in range(1, n + 1):',
  '            if s1[i - 1] == s2[j - 1]: dp[i][j] = dp[i - 1][j - 1]',
  '            else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])',
  '    return dp[m][n]',
].join('\n');

const edGo = [
  'func minDistance(s1, s2 string) int {',
  '    dp := make2D(m+1, n+1)',
  '    for i := 0; i <= m; i++ { dp[i][0] = i }',
  '    for j := 0; j <= n; j++ { dp[0][j] = j }',
  '    for i := 1; i <= m; i++ {',
  '        for j := 1; j <= n; j++ {',
  '            if s1[i-1] == s2[j-1] { dp[i][j] = dp[i-1][j-1] }',
  '            else { dp[i][j] = 1 + min3(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) }',
  '        }',
  '    }',
  '    return dp[m][n]',
  '}',
].join('\n');

export const editDistanceAlgo = {
  id: 'edit-distance',
  name: '编辑距离',
  enName: 'Edit Distance',
  category: 'dp',
  tag: 'LC 72',
  viewType: 'dp2d',
  analogy: '✍️ 把 "horse" 改成 "ros" 最少几步？看末尾两个字母：一样就直接继承左上角（免费）；不一样就在「删除(上)、插入(左)、替换(左上)」里选最省的再 +1！',
  steps: [
    '定义 dp[i][j] = 把 s1 前 i 个字符变成 s2 前 j 个字符的最少操作数',
    '若 s1[i-1] == s2[j-1]，末尾已匹配直接继承 dp[i-1][j-1]',
    '否则在删除 dp[i-1][j]、插入 dp[i][j-1]、替换 dp[i-1][j-1] 中取最小 + 1',
  ],
  complexity: {
    avg: 'O(m · n)',
    space: 'O(m · n)',
    note: '双字符串 2D DP 终极代表题（LC 72），拼写纠错与 DNA 序列比对核心算法',
  },
  code: { java: edJava, python: edPython, go: edGo },
  lineMap: {
    init: { java: 4, python: 4, go: 4 },
    same: { java: 7, python: 7, go: 7 },
    diff: { java: 8, python: 8, go: 8 },
    done: { java: 11, python: 9, go: 11 },
  },
  generateFrames() {
    const s1 = 'horse';
    const s2 = 'ros';
    const m = s1.length;
    const n = s2.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const filled = Array.from({ length: m + 1 }, (_, r) =>
      Array.from({ length: n + 1 }, (_, c) => r === 0 || c === 0)
    );
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    const rowLabels = ['""', ...s1.split('').map((c, i) => `${i + 1}:${c}`)];
    const colLabels = ['""', ...s2.split('')];
    const topMeta = [`源串 s1 = "${s1}"`, `目标串 s2 = "${s2}"`];
    const clone = () => dp.map((row, r) => row.map((v, c) => (filled[r][c] ? v : null)));
    const frames = [];

    frames.push({
      action: 'info',
      badge: '初始化边界',
      desc: '把空串变目标串需插入 j 次，把源串变空串需删除 i 次，边界已填好',
      step: 'init',
      stats: { primaryLabel: '目标', primaryVal: 'horse→ros' },
      view: { type: 'dp2d', cornerLabel: 's1 \\ s2', rowLabels, colLabels, topMeta, dp: clone(), cur: null, formula: '准备逐格填充编辑距离矩阵' },
    });

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        filled[i][j] = true;
        const same = s1[i - 1] === s2[j - 1];
        if (same) {
          dp[i][j] = dp[i - 1][j - 1];
          frames.push({
            action: 'sorted',
            badge: `匹配 '${s1[i - 1]}'`,
            desc: `'${s1[i - 1]}' == '${s2[j - 1]}' 字符相同，无需操作，直接继承左上 dp[${i - 1}][${j - 1}] = ${dp[i][j]}`,
            step: 'same',
            stats: { primaryLabel: `dp[${i}][${j}]`, primaryVal: dp[i][j] },
            view: {
              type: 'dp2d',
              cornerLabel: 's1 \\ s2',
              rowLabels,
              colLabels,
              topMeta,
              dp: clone(),
              cur: [i, j],
              fromPick: [i - 1, j - 1],
              formula: `相同 '${s1[i - 1]}' → dp[${i}][${j}] = dp[${i - 1}][${j - 1}] = ${dp[i][j]}`,
            },
          });
        } else {
          dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
          frames.push({
            action: 'pivot',
            badge: `操作 +1`,
            desc: `'${s1[i - 1]}' ≠ '${s2[j - 1]}'：min(删${dp[i - 1][j]}, 插${dp[i][j - 1]}, 改${dp[i - 1][j - 1]}) + 1 = ${dp[i][j]}`,
            step: 'diff',
            stats: { primaryLabel: `dp[${i}][${j}]`, primaryVal: dp[i][j] },
            view: {
              type: 'dp2d',
              cornerLabel: 's1 \\ s2',
              rowLabels,
              colLabels,
              topMeta,
              dp: clone(),
              cur: [i, j],
              fromSkip: [i - 1, j],
              fromPick: [i - 1, j - 1],
              formula: `1 + min(${dp[i - 1][j]}, ${dp[i][j - 1]}, ${dp[i - 1][j - 1]}) = ${dp[i][j]}`,
            },
          });
        }
      }
    }

    frames.push({
      action: 'done',
      badge: '计算完成',
      desc: `将 "horse" 变为 "ros" 最少只需 dp[${m}][${n}] = ${dp[m][n]} 步（h→r，删 r，删 e）！`,
      step: 'done',
      stats: { primaryLabel: '最少步数', primaryVal: dp[m][n] },
      view: {
        type: 'dp2d',
        cornerLabel: 's1 \\ s2',
        rowLabels,
        colLabels,
        topMeta,
        dp: clone(),
        cur: [m, n],
        formula: `最终答案：dp[${m}][${n}] = ${dp[m][n]} 步`,
      },
    });
    return frames;
  },
};
