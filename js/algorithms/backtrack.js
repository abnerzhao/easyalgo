// 回溯算法：全排列 (LC 46)、N 皇后 (LC 51)

// ============================================================
// 1. LC 46. 全排列 (Permutations)
// ============================================================
const permJava = [
  'void backtrack(int[] nums, boolean[] used) {',
  '    if (path.size() == nums.length) {',
  '        res.add(new ArrayList<>(path)); // 凑满拍照存档',
  '        return;',
  '    }',
  '    for (int i = 0; i < nums.length; i++) {',
  '        if (used[i]) continue;',
  '        used[i] = true; path.add(nums[i]); // 做选择',
  '        backtrack(nums, used);             // 递归下一位',
  '        path.remove(path.size() - 1);      // 撤销选择',
  '        used[i] = false;',
  '    }',
  '}',
].join('\n');

const permPython = [
  'def backtrack(nums, used, path, res):',
  '    if len(path) == len(nums):',
  '        res.append(path[:])  # 凑满拍照存档',
  '        return',
  '    for i, num in enumerate(nums):',
  '        if used[i]: continue',
  '        used[i] = True; path.append(num)  # 做选择',
  '        backtrack(nums, used, path, res)  # 递归下一位',
  '        path.pop(); used[i] = False       # 撤销选择',
].join('\n');

const permGo = [
  'func backtrack(nums []int, used []bool, path []int) {',
  '    if len(path) == len(nums) {',
  '        res = append(res, append([]int{}, path...))',
  '        return',
  '    }',
  '    for i, num := range nums {',
  '        if used[i] { continue }',
  '        used[i] = true; path = append(path, num) // 做选择',
  '        backtrack(nums, used, path)              // 递归',
  '        path = path[:len(path)-1]; used[i] = false // 撤销',
  '    }',
  '}',
].join('\n');

export const permutationsAlgo = {
  id: 'permutations',
  name: '全排列',
  enName: 'Permutations',
  category: 'backtrack',
  tag: 'LC 46',
  viewType: 'perm-tree',
  analogy: '📸 像 3 个人排队拍合照：先让一个人站坑，剩下人填后面的坑；拍完照后最后进来的人退回原地，换下一个人继续站！',
  steps: [
    '做选择：从没用过的数字里挑一个加入 path，并标记 used[i] = true',
    '递归进入下一层，凑满长度就把 path 快照存入 res',
    '撤销选择（回溯）：把刚加的数字吐出来并取消标记，换同层下一个数',
  ],
  complexity: {
    avg: 'O(n · n!)',
    space: 'O(n)',
    note: '回溯算法最经典的入门必考题（LC 46），掌握它就掌握了排列类模板',
  },
  code: { java: permJava, python: permPython, go: permGo },
  lineMap: {
    start: { java: 1, python: 1, go: 1 },
    choose: { java: 8, python: 7, go: 8 },
    collect: { java: 3, python: 3, go: 3 },
    undo: { java: 10, python: 9, go: 10 },
    done: { java: 13, python: 9, go: 12 },
  },
  generateFrames() {
    const nums = [1, 2, 3];
    const path = [];
    const used = [false, false, false];
    const res = [];
    const visited = new Set(['']);
    const doneLeaves = new Set();
    const frames = [];

    const snap = (action, badge, desc, step, extra = {}) => {
      const curId = path.join(',');
      const activeNodes = new Set(['']);
      const activeEdges = new Set();
      let prev = '';
      for (let k = 0; k < path.length; k++) {
        const next = path.slice(0, k + 1).join(',');
        activeNodes.add(next);
        activeEdges.add(`${prev}->${next}`);
        prev = next;
      }
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已收集排列', primaryVal: res.length },
        view: {
          type: 'perm-tree',
          nodeId: curId,
          path: [...path],
          used: [...used],
          res: res.map((r) => [...r]),
          visited: Array.from(visited),
          doneLeaves: Array.from(doneLeaves),
          activeNodes: Array.from(activeNodes),
          activeEdges: Array.from(activeEdges),
          backEdge: extra.backEdge || null,
          justCollectedIdx: extra.justCollectedIdx ?? -1,
        },
      });
    };

    snap('info', '开始', '从空队列 [] 开始，尝试第 1 个站位', 'start');

    function backtrack() {
      if (path.length === nums.length) {
        res.push([...path]);
        doneLeaves.add(path.join(','));
        snap('sorted', '收集结果', `凑满 3 人 [${path.join(',')}]，拍照存入 res！`, 'collect', {
          justCollectedIdx: res.length - 1,
        });
        return;
      }
      for (let i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        const num = nums[i];
        const parentId = path.join(',');
        used[i] = true;
        path.push(num);
        const childId = path.join(',');
        visited.add(childId);

        snap('pivot', '做选择', `选 ${num} 站入第 ${path.length} 位（used[${i}] = true）`, 'choose');

        backtrack();

        path.pop();
        used[i] = false;
        snap('compare', '撤销回溯', `撤销 ${num}，退回上一层换人（used[${i}] = false）`, 'undo', {
          backEdge: `${parentId}->${childId}`,
        });
      }
    }

    backtrack();
    snap('done', '完成', '全部 6 种排列找齐，回溯结束！', 'done');
    return frames;
  },
};

// ============================================================
// 2. LC 51. N 皇后 (4×4 棋盘)
// ============================================================
const queensJava = [
  'void backtrack(int row) {',
  '    if (row == n) { res.add(snapshot(board)); return; }',
  '    for (int col = 0; col < n; col++) {',
  '        // 检查列、主对角线、副对角线是否冲突',
  '        if (cols[col] || d1[row-col+n] || d2[row+col]) continue;',
  '        board[row][col] = \'Q\'; mark(row, col, true);  // 放皇后',
  '        backtrack(row + 1);                           // 下一行',
  '        board[row][col] = \'.\'; mark(row, col, false); // 撤回',
  '    }',
  '}',
].join('\n');

const queensPython = [
  'def backtrack(row):',
  '    if row == n: res.append(snapshot(board)); return',
  '    for col in range(n):',
  '        # 检查列、主/副对角线是否冲突',
  '        if col in cols or (row-col) in d1 or (row+col) in d2: continue',
  '        place_queen(row, col)   # 放皇后 + 占坑',
  '        backtrack(row + 1)      # 递归下一行',
  '        remove_queen(row, col)  # 撤销回溯',
].join('\n');

const queensGo = [
  'func backtrack(row int) {',
  '    if row == n { res = append(res, snapshot(board)); return }',
  '    for col := 0; col < n; col++ {',
  '        if cols[col] || d1[row-col+n] || d2[row+col] { continue }',
  '        placeQueen(row, col)  // 放皇后 + 占坑',
  '        backtrack(row + 1)    // 递归下一行',
  '        removeQueen(row, col) // 撤销回溯',
  '    }',
  '}',
].join('\n');

export const nQueensAlgo = {
  id: 'n-queens',
  name: 'N 皇后（4×4）',
  enName: 'N-Queens',
  category: 'backtrack',
  tag: 'LC 51',
  viewType: 'queens',
  analogy: '♛ 在 4×4 棋盘按行放 4 个皇后，每个皇后横竖斜都会攻击：放得下就去下一行，走入死胡同就拿走上一行的皇后换一列再试！',
  steps: [
    '逐行递归，每行只放一个皇后，避免同行冲突',
    '用列、主对角线 (r-c)、副对角线 (r+c) 三个标记 O(1) 判冲突',
    '走到第 4 行即找到一种合法摆法；退回时拿走皇后继续探索',
  ],
  complexity: {
    avg: 'O(n!)',
    space: 'O(n)',
    note: '回溯 + 剪枝的巅峰代表题（LC 51）；4 皇后共有 2 组合法解',
  },
  code: { java: queensJava, python: queensPython, go: queensGo },
  lineMap: {
    start: { java: 1, python: 1, go: 1 },
    conflict: { java: 5, python: 5, go: 4 },
    place: { java: 6, python: 6, go: 5 },
    collect: { java: 2, python: 2, go: 2 },
    remove: { java: 8, python: 8, go: 7 },
    done: { java: 10, python: 8, go: 9 },
  },
  generateFrames() {
    const n = 4;
    const queens = Array(n).fill(-1); // queens[r] = col
    const cols = new Set();
    const d1 = new Set();
    const d2 = new Set();
    const solutions = [];
    const frames = [];

    const snap = (action, badge, desc, step, extra = {}) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已找到解', primaryVal: solutions.length },
        view: {
          type: 'queens',
          n,
          queens: [...queens],
          tryCell: extra.tryCell || null,
          conflictCell: extra.conflictCell || null,
          solutions: solutions.map((s) => [...s]),
        },
      });
    };

    snap('info', '开始', '在 4×4 棋盘按行尝试放置 4 个互不攻击的皇后', 'start');

    function backtrack(row) {
      if (row === n) {
        solutions.push([...queens]);
        snap('sorted', `找到第 ${solutions.length} 组解`, `4 个皇后全部合法放置！列位置 [${queens.join(', ')}]`, 'collect');
        return;
      }
      for (let col = 0; col < n; col++) {
        if (cols.has(col) || d1.has(row - col) || d2.has(row + col)) {
          snap('swap', '位置冲突', `第 ${row} 行第 ${col} 列与已有皇后同列或同斜线，剪枝跳过`, 'conflict', {
            conflictCell: [row, col],
          });
          continue;
        }
        queens[row] = col;
        cols.add(col);
        d1.add(row - col);
        d2.add(row + col);
        snap('pivot', '放置皇后', `在第 ${row} 行第 ${col} 列放置皇后 ♛，进入第 ${row + 1} 行`, 'place', {
          tryCell: [row, col],
        });

        backtrack(row + 1);

        queens[row] = -1;
        cols.delete(col);
        d1.delete(row - col);
        d2.delete(row + col);
        snap('compare', '撤销回溯', `拿走第 ${row} 行第 ${col} 列的皇后，尝试本行下一列`, 'remove');
      }
    }

    backtrack(0);
    snap('done', '搜索完毕', `4 皇后全部搜索完成，共找到 ${solutions.length} 组合法解！`, 'done');
    return frames;
  },
};

// ============================================================
// 3. LC 78. 子集 (Subsets)
// ============================================================
const subJava = [
  'void backtrack(int[] nums, int start) {',
  '    res.add(new ArrayList<>(path)); // 每个节点都是一个合法子集！',
  '    for (int i = start; i < nums.length; i++) {',
  '        path.add(nums[i]);          // 做选择',
  '        backtrack(nums, i + 1);     // 只能往后选，避免重复',
  '        path.remove(path.size()-1); // 撤销选择',
  '    }',
  '}',
].join('\n');

const subPython = [
  'def backtrack(nums, start, path, res):',
  '    res.append(path[:])  # 每个节点都是一个合法子集',
  '    for i in range(start, len(nums)):',
  '        path.append(nums[i])         # 做选择',
  '        backtrack(nums, i + 1, path, res)',
  '        path.pop()                   # 撤销选择',
].join('\n');

const subGo = [
  'func backtrack(nums []int, start int, path []int) {',
  '    res = append(res, append([]int{}, path...)) // 收集当前子集',
  '    for i := start; i < len(nums); i++ {',
  '        path = append(path, nums[i]) // 做选择',
  '        backtrack(nums, i+1, path)',
  '        path = path[:len(path)-1]    // 撤销选择',
  '    }',
  '}',
].join('\n');

export const subsetsAlgo = {
  id: 'subsets',
  name: '子集',
  enName: 'Subsets',
  category: 'backtrack',
  tag: 'LC 78',
  viewType: 'generic-tree',
  analogy: '🧺 像逛超市往购物篮放商品：篮子空着也算一种方案，每往里多放一件都拍张照存档；并且只往后看、不回头拿前面看过的商品，防止重复！',
  steps: [
    '一进入递归就把当前 path 存入 res（树的每一个节点都是一个子集）',
    '用 start 控制只能从当前下标往后选（不需要 used[] 数组）',
    '递归返回后把刚才选的数吐出来（撤销选择），尝试同层下一个数',
  ],
  complexity: {
    avg: 'O(n · 2ⁿ)',
    space: 'O(n)',
    note: 'LeetCode 78 子集类母题；[1,2,3] 共 2³ = 8 个子集，每个节点都收集',
  },
  code: { java: subJava, python: subPython, go: subGo },
  lineMap: {
    collect: { java: 2, python: 2, go: 2 },
    choose: { java: 4, python: 4, go: 4 },
    undo: { java: 6, python: 6, go: 6 },
    done: { java: 8, python: 6, go: 8 },
  },
  generateFrames() {
    const nums = [1, 2, 3];
    // 8 个节点的完整决策树结构
    const allNodes = [
      { id: '', parent: null, label: '[]', depth: 0 },
      { id: '1', parent: '', label: '1', depth: 1 },
      { id: '2', parent: '', label: '2', depth: 1 },
      { id: '3', parent: '', label: '3', depth: 1 },
      { id: '1,2', parent: '1', label: '12', depth: 2 },
      { id: '1,3', parent: '1', label: '13', depth: 2 },
      { id: '2,3', parent: '2', label: '23', depth: 2 },
      { id: '1,2,3', parent: '1,2', label: '123', depth: 3 },
    ];
    const path = [];
    const res = [];
    const visited = new Set(['']);
    const collected = new Set();
    const frames = [];

    const snap = (action, badge, desc, step, extra = {}) => {
      const curId = path.join(',');
      const activeNodes = [''];
      const activeEdges = [];
      let prev = '';
      for (let k = 0; k < path.length; k++) {
        const next = path.slice(0, k + 1).join(',');
        activeNodes.push(next);
        activeEdges.push(`${prev}->${next}`);
        prev = next;
      }
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已收集子集', primaryVal: res.length },
        view: {
          type: 'generic-tree',
          nodes: allNodes,
          nodeId: curId,
          path: [...path],
          res: res.map((r) => `[${r.join(',')}]`),
          totalTarget: 8,
          visited: Array.from(visited),
          doneNodes: Array.from(collected),
          activeNodes,
          activeEdges,
          backEdge: extra.backEdge || null,
          justCollectedIdx: extra.justCollectedIdx ?? -1,
        },
      });
    };

    function backtrack(start) {
      res.push([...path]);
      collected.add(path.join(','));
      snap('sorted', '收集子集', `收集当前节点 [${path.join(',')}]（共 ${res.length}/8 个）`, 'collect', {
        justCollectedIdx: res.length - 1,
      });

      for (let i = start; i < nums.length; i++) {
        const parentId = path.join(',');
        path.push(nums[i]);
        const childId = path.join(',');
        visited.add(childId);
        snap('pivot', '做选择', `从 start=${start} 选 ${nums[i]} 加入 path，下层从 ${i + 1} 开始`, 'choose');

        backtrack(i + 1);

        path.pop();
        snap('compare', '撤销回溯', `吐出 ${nums[i]}，退回上一层继续尝试`, 'undo', {
          backEdge: `${parentId}->${childId}`,
        });
      }
    }

    backtrack(0);
    snap('done', '完成', '全部 2³ = 8 个子集收集完毕！', 'done');
    return frames;
  },
};

// ============================================================
// 4. LC 39. 组合总和 (Combination Sum)
// ============================================================
const combJava = [
  'void backtrack(int[] cands, int remain, int start) {',
  '    if (remain == 0) { res.add(new ArrayList<>(path)); return; }',
  '    for (int i = start; i < cands.length; i++) {',
  '        if (cands[i] > remain) break; // 排序后剪枝！',
  '        path.add(cands[i]);',
  '        backtrack(cands, remain - cands[i], i); // 可重复选传 i',
  '        path.remove(path.size() - 1);           // 撤销选择',
  '    }',
  '}',
].join('\n');

const combPython = [
  'def backtrack(cands, remain, start, path, res):',
  '    if remain == 0: res.append(path[:]); return',
  '    for i in range(start, len(cands)):',
  '        if cands[i] > remain: break  # 排序后剪枝',
  '        path.append(cands[i])',
  '        backtrack(cands, remain - cands[i], i, path, res)  # 可重复选传 i',
  '        path.pop()                                         # 撤销选择',
].join('\n');

const combGo = [
  'func backtrack(cands []int, remain, start int, path []int) {',
  '    if remain == 0 { res = append(res, append([]int{}, path...)); return }',
  '    for i := start; i < len(cands); i++ {',
  '        if cands[i] > remain { break } // 排序后剪枝',
  '        path = append(path, cands[i])',
  '        backtrack(cands, remain-cands[i], i, path) // 可重复选传 i',
  '        path = path[:len(path)-1]                  // 撤销选择',
  '    }',
  '}',
].join('\n');

export const combinationSumAlgo = {
  id: 'combination-sum',
  name: '组合总和',
  enName: 'Combination Sum',
  category: 'backtrack',
  tag: 'LC 39',
  viewType: 'generic-tree',
  analogy: '🎯 用候选数 [2, 3, 6] 凑目标 6（同数可重复选）：先升序排好，每次用剩余值 remain 减去选的数；如果当前数已经比 remain 大，后面的只会更大，直接一刀剪枝！',
  steps: [
    '先把候选数组升序排序，方便在循环里提前 break 剪枝',
    '允许重复选同一个数，所以下一层递归传 i（而不是 i + 1）',
    '当 remain == 0 收集组合；超过 remain 直接剪枝并撤销回溯',
  ],
  complexity: {
    avg: 'O(S)',
    space: 'O(target)',
    note: 'LeetCode 39 组合 + 剪枝经典题；S 为所有可行解的长度总和',
  },
  code: { java: combJava, python: combPython, go: combGo },
  lineMap: {
    start: { java: 1, python: 1, go: 1 },
    collect: { java: 2, python: 2, go: 2 },
    prune: { java: 4, python: 4, go: 4 },
    choose: { java: 6, python: 6, go: 6 },
    undo: { java: 7, python: 7, go: 7 },
    done: { java: 9, python: 7, go: 9 },
  },
  generateFrames() {
    const cands = [2, 3, 6];
    const target = 6;
    // 预构建整棵搜索树节点（仅 8 个节点，布局极清爽）
    const allNodes = [
      { id: '', parent: null, label: '余6', depth: 0 },
      { id: '2', parent: '', label: '2(余4)', depth: 1 },
      { id: '3', parent: '', label: '3(余3)', depth: 1 },
      { id: '6', parent: '', label: '6(余0)', depth: 1 },
      { id: '2,2', parent: '2', label: '2,2(余2)', depth: 2 },
      { id: '2,3', parent: '2', label: '2,3(余1)', depth: 2 },
      { id: '3,3', parent: '3', label: '3,3(余0)', depth: 2 },
      { id: '2,2,2', parent: '2,2', label: '2,2,2', depth: 3 },
    ];
    const path = [];
    const res = [];
    const visited = new Set(['']);
    const collected = new Set();
    const frames = [];

    const snap = (action, badge, desc, step, extra = {}) => {
      const curId = path.join(',');
      const activeNodes = [''];
      const activeEdges = [];
      let prev = '';
      for (let k = 0; k < path.length; k++) {
        const next = path.slice(0, k + 1).join(',');
        activeNodes.push(next);
        activeEdges.push(`${prev}->${next}`);
        prev = next;
      }
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已找到组合', primaryVal: res.length },
        view: {
          type: 'generic-tree',
          nodes: allNodes,
          nodeId: curId,
          path: [...path],
          res: res.map((r) => `[${r.join(',')}]`),
          totalTarget: 3,
          visited: Array.from(visited),
          doneNodes: Array.from(collected),
          activeNodes,
          activeEdges,
          backEdge: extra.backEdge || null,
          justCollectedIdx: extra.justCollectedIdx ?? -1,
        },
      });
    };

    snap('info', '开始搜索', '候选数 [2, 3, 6] 凑目标 6，每个数字可无限重复使用', 'start');

    function backtrack(remain, start) {
      if (remain === 0) {
        res.push([...path]);
        collected.add(path.join(','));
        snap('sorted', '凑齐目标', `remain == 0！找到合法组合 [${path.join(', ')}]`, 'collect', {
          justCollectedIdx: res.length - 1,
        });
        return;
      }
      for (let i = start; i < cands.length; i++) {
        if (cands[i] > remain) {
          snap('swap', '排序剪枝', `候选数 ${cands[i]} > 剩余值 ${remain}，后面更大直接 break 剪枝`, 'prune');
          break;
        }
        const parentId = path.join(',');
        path.push(cands[i]);
        const childId = path.join(',');
        visited.add(childId);
        snap('pivot', '做选择', `选择 ${cands[i]}，剩余值 remain = ${remain - cands[i]}（下层仍从下标 ${i} 起）`, 'choose');

        backtrack(remain - cands[i], i);

        path.pop();
        snap('compare', '撤销回溯', `吐出 ${cands[i]}，恢复剩余值 ${remain}`, 'undo', {
          backEdge: `${parentId}->${childId}`,
        });
      }
    }

    backtrack(target, 0);
    snap('done', '搜索完成', `共找到 ${res.length} 组合法解：[2,2,2]、[3,3]、[6]`, 'done');
    return frames;
  },
};
