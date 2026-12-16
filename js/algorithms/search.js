// 搜索算法：二分查找、BFS 迷宫最短路、DFS 岛屿数量 (LC 200)

// ============================================================
// 1. 二分查找 (Binary Search)
// ============================================================
const bsJava = [
  'int binarySearch(int[] nums, int target) {',
  '    int left = 0, right = nums.length - 1;',
  '    while (left <= right) {',
  '        int mid = left + (right - left) / 2;',
  '        if (nums[mid] == target) return mid; // 命中目标',
  '        else if (nums[mid] < target) left = mid + 1;  // 排除左半边',
  '        else right = mid - 1;                         // 排除右半边',
  '    }',
  '    return -1;',
  '}',
].join('\n');

const bsPython = [
  'def binary_search(nums, target):',
  '    left, right = 0, len(nums) - 1',
  '    while left <= right:',
  '        mid = (left + right) // 2',
  '        if nums[mid] == target: return mid  # 命中目标',
  '        elif nums[mid] < target: left = mid + 1',
  '        else: right = mid - 1',
  '    return -1',
].join('\n');

const bsGo = [
  'func binarySearch(nums []int, target int) int {',
  '    left, right := 0, len(nums)-1',
  '    for left <= right {',
  '        mid := left + (right-left)/2',
  '        if nums[mid] == target { return mid }',
  '        if nums[mid] < target { left = mid + 1 } else { right = mid - 1 }',
  '    }',
  '    return -1',
  '}',
].join('\n');

export const binarySearchAlgo = {
  id: 'binary-search',
  name: '二分查找',
  enName: 'Binary Search',
  category: 'search',
  tag: '基础模板',
  viewType: 'array-search',
  analogy: '📖 像翻字典找单词：每次直接翻到正中间，目标比中间大就扔掉前半本，比中间小就扔掉后半本，几步就能精准定位！',
  steps: [
    '在有序数组两端放左右指针 left、right，划定当前候选区间',
    '计算中点 mid，比较 nums[mid] 与目标值 target',
    '相等即命中；否则直接排除不可能的那一整半，区间每次减半',
  ],
  complexity: {
    avg: 'O(log n)',
    space: 'O(1)',
    note: '前提是数组有序（或具有二段单调性）；10 亿条数据最多只需 30 次比较',
  },
  code: { java: bsJava, python: bsPython, go: bsGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    mid: { java: 4, python: 4, go: 4 },
    found: { java: 5, python: 5, go: 5 },
    goRight: { java: 6, python: 6, go: 6 },
    goLeft: { java: 7, python: 7, go: 6 },
  },
  generateFrames() {
    const nums = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
    const target = 23;
    const frames = [];
    let left = 0;
    let right = nums.length - 1;
    let steps = 0;

    const push = (opts) => {
      frames.push({
        action: opts.action,
        badge: opts.badge,
        desc: opts.desc,
        step: opts.step,
        stats: { primaryLabel: '查找次数', primaryVal: steps },
        view: {
          type: 'array-search',
          array: [...nums],
          meta: [`目标值 target = ${target}`, `候选区间 [${left} .. ${right}]`],
          activeRange: [left, right],
          ...opts.view,
        },
      });
    };

    push({
      action: 'info',
      badge: '初始化',
      desc: `在有序数组中查找 target = ${target}，初始范围 [0 .. ${right}]`,
      step: 'init',
      view: { pointers: { [left]: 'L', [right]: 'R' } },
    });

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);
      steps++;
      const ptrs = { [left]: 'L', [right]: 'R' };
      ptrs[mid] = mid === left && mid === right ? 'L/M/R' : mid === left ? 'L/M' : mid === right ? 'M/R' : 'mid';

      push({
        action: 'compare',
        badge: '取中点',
        desc: `计算 mid = ${mid}，检查 nums[${mid}] = ${nums[mid]} 与目标 ${target}`,
        step: 'mid',
        view: { comparing: [mid], pointers: ptrs },
      });

      if (nums[mid] === target) {
        push({
          action: 'done',
          badge: '命中目标',
          desc: `nums[${mid}] == ${target}，查找成功！仅用 ${steps} 次比较就锁定下标 ${mid}`,
          step: 'found',
          view: { found: [mid], pointers: { [mid]: '命中' } },
        });
        break;
      } else if (nums[mid] < target) {
        left = mid + 1;
        push({
          action: 'info',
          badge: '排除左半',
          desc: `${nums[mid]} < ${target}，左半边 [${0}..${mid}] 全部不可能，left 移到 ${left}`,
          step: 'goRight',
          view: { activeRange: [left, right], pointers: { [left]: 'L', [right]: 'R' } },
        });
      } else {
        right = mid - 1;
        push({
          action: 'info',
          badge: '排除右半',
          desc: `${nums[mid]} > ${target}，右半边 [${mid}..${nums.length - 1}] 全部不可能，right 移到 ${right}`,
          step: 'goLeft',
          view: { activeRange: [left, right], pointers: { [left]: 'L', [right]: 'R' } },
        });
      }
    }

    return frames;
  },
};

// ============================================================
// 2. BFS 广度优先搜索（迷宫最短路径）
// ============================================================
const bfsJava = [
  'int shortestPath(int[][] grid) {',
  '    Queue<int[]> q = new LinkedList<>();',
  '    q.offer(new int[]{0, 0}); // 起点入队',
  '    visited[0][0] = true;',
  '    while (!q.isEmpty()) {',
  '        int[] cur = q.poll(); // 取出当前层队头节点',
  '        if (cur[0] == endR && cur[1] == endC) return dist;',
  '        for (int[] d : DIRS) { // 向四个方向扩散一圈',
  '            int nr = cur[0] + d[0], nc = cur[1] + d[1];',
  '            if (canVisit(nr, nc)) {',
  '                visited[nr][nc] = true;',
  '                q.offer(new int[]{nr, nc});',
  '            }',
  '        }',
  '    }',
  '    return -1;',
  '}',
].join('\n');

const bfsPython = [
  'def shortest_path(grid):',
  '    q = deque([(0, 0)])  # 起点入队',
  '    visited.add((0, 0))',
  '    while q:',
  '        r, c = q.popleft()  # 取出队头节点',
  '        if (r, c) == (end_r, end_c): return dist',
  '        for dr, dc in [(0,1), (1,0), (0,-1), (-1,0)]:',
  '            nr, nc = r + dr, c + dc',
  '            if can_visit(nr, nc):',
  '                visited.add((nr, nc))',
  '                q.append((nr, nc))',
  '    return -1',
].join('\n');

const bfsGo = [
  'func shortestPath(grid [][]int) int {',
  '    q := [][2]int{{0, 0}} // 起点入队',
  '    visited[0][0] = true',
  '    for len(q) > 0 {',
  '        cur := q[0]; q = q[1:] // 队头出队',
  '        if cur[0] == endR && cur[1] == endC { return dist }',
  '        for _, d := range dirs {',
  '            nr, nc := cur[0]+d[0], cur[1]+d[1]',
  '            if canVisit(nr, nc) {',
  '                visited[nr][nc] = true',
  '                q = append(q, [2]int{nr, nc})',
  '            }',
  '        }',
  '    }',
  '    return -1',
  '}',
].join('\n');

export const bfsMazeAlgo = {
  id: 'bfs-maze',
  name: 'BFS 广度优先搜索',
  enName: 'Breadth-First Search',
  category: 'search',
  tag: '最短路径',
  viewType: 'grid',
  analogy: '🌊 像往池塘里扔一颗石子：水波一圈一圈均匀向外扩散，第一圈波纹碰到的终点，一定就是最短路径！',
  steps: [
    '把起点放入先进先出队列 Queue，并标记为已访问',
    '每次从队头弹出一个格子，把四周能走的未访问邻居全部加入队尾',
    '按距离从近到远一层层推进，首次触达终点即得到最短步数',
  ],
  complexity: {
    avg: 'O(V + E)',
    space: 'O(V)',
    note: '无权图/网格求“最短路径、最少步数”的首选算法（用队列保证按层扩展）',
  },
  code: { java: bfsJava, python: bfsPython, go: bfsGo },
  lineMap: {
    init: { java: 3, python: 2, go: 2 },
    pop: { java: 6, python: 5, go: 5 },
    enqueue: { java: 12, python: 11, go: 11 },
    found: { java: 7, python: 6, go: 6 },
  },
  generateFrames() {
    // 0: 路, 1: 墙
    const maze = [
      [0, 0, 1, 0, 0],
      [1, 0, 0, 0, 1],
      [0, 0, 1, 0, 0],
      [0, 1, 0, 1, 0],
      [0, 0, 0, 0, 0],
    ];
    const R = 5;
    const C = 5;
    const start = [0, 0];
    const end = [4, 4];
    const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    const visited = Array.from({ length: R }, () => Array(C).fill(false));
    const dist = Array.from({ length: R }, () => Array(C).fill(-1));
    const parent = Array.from({ length: R }, () => Array(C).fill(null));
    const frames = [];

    const makeCells = (cur, pathSet = new Set()) => {
      const cells = [];
      for (let r = 0; r < R; r++) {
        const row = [];
        for (let c = 0; c < C; c++) {
          let state = maze[r][c] === 1 ? 'wall' : 'empty';
          let label = maze[r][c] === 1 ? '' : '';
          if (visited[r][c]) {
            state = 'visited';
            label = String(dist[r][c]);
          }
          if (r === start[0] && c === start[1]) {
            state = pathSet.size ? 'path' : 'start';
            label = '起';
          }
          if (r === end[0] && c === end[1]) {
            state = pathSet.size ? 'path' : 'end';
            label = pathSet.size ? `${dist[r][c]}步` : '终';
          }
          if (pathSet.has(`${r},${c}`) && !(r === start[0] && c === start[1]) && !(r === end[0] && c === end[1])) {
            state = 'path';
            label = String(dist[r][c]);
          }
          if (cur && cur[0] === r && cur[1] === c && !pathSet.size) {
            state = 'current';
            label = String(dist[r][c]);
          }
          row.push({ state, label });
        }
        cells.push(row);
      }
      return cells;
    };

    const q = [[0, 0]];
    visited[0][0] = true;
    dist[0][0] = 0;
    let expanded = 0;

    frames.push({
      action: 'info',
      badge: '起点入队',
      desc: '起点 (0,0) 入队，准备按层向外波纹式搜索到达终点 (4,4) 的最短路',
      step: 'init',
      stats: { primaryLabel: '已探索格', primaryVal: 1 },
      view: { type: 'grid', mode: 'bfs', cells: makeCells([0, 0]), info: '队列 Queue: [(0,0)]' },
    });

    while (q.length > 0) {
      const [r, c] = q.shift();
      expanded++;

      frames.push({
        action: 'compare',
        badge: '队头出队',
        desc: `弹出队头 (${r},${c})（距起点 ${dist[r][c]} 步），检查四个方向的邻居`,
        step: 'pop',
        stats: { primaryLabel: '已探索格', primaryVal: expanded },
        view: {
          type: 'grid',
          mode: 'bfs',
          cells: makeCells([r, c]),
          info: `当前层距离 = ${dist[r][c]} ｜ 队列剩余 ${q.length} 格`,
        },
      });

      if (r === end[0] && c === end[1]) {
        const pathSet = new Set();
        let cur = [r, c];
        while (cur) {
          pathSet.add(`${cur[0]},${cur[1]}`);
          cur = parent[cur[0]][cur[1]];
        }
        frames.push({
          action: 'done',
          badge: '找到最短路',
          desc: `到达终点 (4,4)！BFS 保证首次到达即为最短路径，共需 ${dist[r][c]} 步`,
          step: 'found',
          stats: { primaryLabel: '最短步数', primaryVal: dist[r][c] },
          view: {
            type: 'grid',
            mode: 'bfs',
            cells: makeCells(null, pathSet),
            info: `最短路径长度 = ${dist[r][c]} 步（绿色高亮）`,
          },
        });
        break;
      }

      const added = [];
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && maze[nr][nc] === 0 && !visited[nr][nc]) {
          visited[nr][nc] = true;
          dist[nr][nc] = dist[r][c] + 1;
          parent[nr][nc] = [r, c];
          q.push([nr, nc]);
          added.push(`(${nr},${nc})`);
        }
      }

      if (added.length > 0) {
        frames.push({
          action: 'bucket',
          badge: '邻居入队',
          desc: `将新发现的邻居 ${added.join('、')} 标记距离 ${dist[r][c] + 1} 并加入队尾`,
          step: 'enqueue',
          stats: { primaryLabel: '已探索格', primaryVal: expanded },
          view: {
            type: 'grid',
            mode: 'bfs',
            cells: makeCells([r, c]),
            info: `队尾新增 ${added.length} 格 ｜ 队列大小 = ${q.length}`,
          },
        });
      }
    }

    return frames;
  },
};

// ============================================================
// 3. LC 200. 岛屿数量 (DFS 深度优先搜索)
// ============================================================
const islandsJava = [
  'int numIslands(char[][] grid) {',
  '    int count = 0;',
  '    for (int r = 0; r < rows; r++) {',
  '        for (int c = 0; c < cols; c++) {',
  '            if (grid[r][c] == \'1\') { // 发现新陆地！',
  '                count++;',
  '                dfs(grid, r, c);     // 把相连的整座岛沉掉染色',
  '            }',
  '        }',
  '    }',
  '    return count;',
  '}',
  'void dfs(char[][] grid, int r, int c) {',
  '    if (outOfBound(r, c) || grid[r][c] != \'1\') return;',
  '    grid[r][c] = \'0\'; // 标记已访问（沉岛）',
  '    dfs(grid, r + 1, c); dfs(grid, r - 1, c);',
  '    dfs(grid, r, c + 1); dfs(grid, r, c - 1);',
  '}',
].join('\n');

const islandsPython = [
  'def num_islands(grid):',
  '    count = 0',
  '    def dfs(r, c):',
  '        if out_of_bound(r, c) or grid[r][c] != "1": return',
  '        grid[r][c] = "0"  # 标记已访问（沉岛）',
  '        dfs(r + 1, c); dfs(r - 1, c)',
  '        dfs(r, c + 1); dfs(r, c - 1)',
  '    for r in range(len(grid)):',
  '        for c in range(len(grid[0])):',
  '            if grid[r][c] == "1":  # 发现新陆地',
  '                count += 1',
  '                dfs(r, c)',
  '    return count',
].join('\n');

const islandsGo = [
  'func numIslands(grid [][]byte) int {',
  '    count := 0',
  '    var dfs func(r, c int)',
  '    dfs = func(r, c int) {',
  '        if outOfBound(r, c) || grid[r][c] != \'1\' { return }',
  '        grid[r][c] = \'0\' // 标记已访问（沉岛）',
  '        dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1)',
  '    }',
  '    for r := range grid {',
  '        for c := range grid[r] {',
  '            if grid[r][c] == \'1\' { // 发现新陆地',
  '                count++; dfs(r, c)',
  '            }',
  '        }',
  '    }',
  '    return count',
  '}',
].join('\n');

export const dfsIslandsAlgo = {
  id: 'dfs-islands',
  name: '岛屿数量（DFS）',
  enName: 'Number of Islands',
  category: 'search',
  tag: 'LC 200',
  viewType: 'grid',
  analogy: '🏝️ 像拿着荧光笔数地图上的海岛：扫到一块没涂色的陆地就计数 +1，然后一口气顺着上下左右把整座岛涂满色，防止重复数！',
  steps: [
    '逐行扫描网格，遇到未访问的陆地（1）就让岛屿计数 count + 1',
    '立刻从这块陆地出发做 DFS，一条路扎到底把相邻陆地全部染色标记',
    '整座岛染完后继续扫描剩余格子，直到扫完整个地图',
  ],
  complexity: {
    avg: 'O(M · N)',
    space: 'O(M · N)',
    note: 'LeetCode 200 超高频面试题；网格连通块问题的万金油模板',
  },
  code: { java: islandsJava, python: islandsPython, go: islandsGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    newIsland: { java: 6, python: 11, go: 12 },
    sink: { java: 15, python: 5, go: 6 },
    done: { java: 11, python: 13, go: 16 },
  },
  generateFrames() {
    const raw = [
      [1, 1, 0, 0, 1],
      [1, 0, 0, 1, 1],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 1, 1],
    ];
    const R = 4;
    const C = 5;
    // 0: 海, 1: 未访陆地, 2+: 第几座岛已染色
    const board = raw.map((row) => [...row]);
    const frames = [];
    let count = 0;

    const toCells = (cur) =>
      board.map((row, r) =>
        row.map((val, c) => {
          let state = val === 0 ? 'water' : val === 1 ? 'land' : `island-${((val - 2) % 4) + 1}`;
          let label = val === 0 ? '~' : val === 1 ? '1' : `#${val - 1}`;
          if (cur && cur[0] === r && cur[1] === c) {
            state = 'current';
          }
          return { state, label };
        })
      );

    frames.push({
      action: 'info',
      badge: '开始扫描',
      desc: '地图中 “1” 表示陆地、“~” 表示海洋，开始逐格扫描统计岛屿数量',
      step: 'init',
      stats: { primaryLabel: '已发现岛屿', primaryVal: 0 },
      view: { type: 'grid', mode: 'islands', cells: toCells(null), info: '当前岛屿总数 count = 0' },
    });

    function dfs(r, c, islandId) {
      if (r < 0 || r >= R || c < 0 || c >= C || board[r][c] !== 1) return;
      board[r][c] = islandId + 1;
      frames.push({
        action: 'bucket',
        badge: `DFS 染色 #${islandId}`,
        desc: `深入访问陆地 (${r},${c})，标记为第 ${islandId} 号岛的一部分`,
        step: 'sink',
        stats: { primaryLabel: '已发现岛屿', primaryVal: count },
        view: {
          type: 'grid',
          mode: 'islands',
          cells: toCells([r, c]),
          info: `正在探索第 #${islandId} 座岛 ｜ 当前总数 = ${count}`,
        },
      });
      dfs(r + 1, c, islandId);
      dfs(r - 1, c, islandId);
      dfs(r, c + 1, islandId);
      dfs(r, c - 1, islandId);
    }

    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        if (board[r][c] === 1) {
          count++;
          frames.push({
            action: 'pivot',
            badge: `发现新岛 #${count}`,
            desc: `扫描到未访问陆地 (${r},${c})！岛屿数 count = ${count}，启动 DFS 染完此岛`,
            step: 'newIsland',
            stats: { primaryLabel: '已发现岛屿', primaryVal: count },
            view: {
              type: 'grid',
              mode: 'islands',
              cells: toCells([r, c]),
              info: `发现第 #${count} 座岛起点 (${r},${c})`,
            },
          });
          dfs(r, c, count);
        }
      }
    }

    frames.push({
      action: 'done',
      badge: '统计完成',
      desc: `全图扫描完毕！共找到 ${count} 座独立岛屿`,
      step: 'done',
      stats: { primaryLabel: '岛屿总数', primaryVal: count },
      view: {
        type: 'grid',
        mode: 'islands',
        cells: toCells(null),
        info: `最终答案：共 ${count} 座岛屿`,
      },
    });

    return frames;
  },
};

// ============================================================
// 4. LC 33. 搜索旋转排序数组 (Search in Rotated Sorted Array)
// ============================================================
const rotJava = [
  'int search(int[] nums, int target) {',
  '    int l = 0, r = nums.length - 1;',
  '    while (l <= r) {',
  '        int mid = l + (r - l) / 2;',
  '        if (nums[mid] == target) return mid;',
  '        if (nums[l] <= nums[mid]) { // 左半边有序',
  '            if (nums[l] <= target && target < nums[mid]) r = mid - 1;',
  '            else l = mid + 1;',
  '        } else {                    // 右半边有序',
  '            if (nums[mid] < target && target <= nums[r]) l = mid + 1;',
  '            else r = mid - 1;',
  '        }',
  '    }',
  '    return -1;',
  '}',
].join('\n');

const rotPython = [
  'def search(nums, target):',
  '    l, r = 0, len(nums) - 1',
  '    while l <= r:',
  '        mid = (l + r) // 2',
  '        if nums[mid] == target: return mid',
  '        if nums[l] <= nums[mid]:  # 左半边有序',
  '            if nums[l] <= target < nums[mid]: r = mid - 1',
  '            else: l = mid + 1',
  '        else:                     # 右半边有序',
  '            if nums[mid] < target <= nums[r]: l = mid + 1',
  '            else: r = mid - 1',
  '    return -1',
].join('\n');

const rotGo = [
  'func search(nums []int, target int) int {',
  '    l, r := 0, len(nums)-1',
  '    for l <= r {',
  '        mid := l + (r-l)/2',
  '        if nums[mid] == target { return mid }',
  '        if nums[l] <= nums[mid] { // 左半边有序',
  '            if nums[l] <= target && target < nums[mid] { r = mid - 1 } else { l = mid + 1 }',
  '        } else {                  // 右半边有序',
  '            if nums[mid] < target && target <= nums[r] { l = mid + 1 } else { r = mid - 1 }',
  '        }',
  '    }',
  '    return -1',
  '}',
].join('\n');

export const rotatedSearchAlgo = {
  id: 'rotated-search',
  name: '搜索旋转排序数组',
  enName: 'Rotated Binary Search',
  category: 'search',
  tag: 'LC 33',
  viewType: 'array-search',
  analogy: '🔄 把有序数组切一刀前后互换后，随便挑中点 mid 切开，左右两半中至少有一半是完全有序的！先看目标在不在有序那一半里，立刻决定扔掉哪一半。',
  steps: [
    '取中点 mid，若 nums[mid] == target 直接命中返回',
    '比较 nums[l] 与 nums[mid]，判断左半段还是右半段是有序区间',
    '检查 target 是否落在有序区间内：在就缩进它，不在就果断去另一半',
  ],
  complexity: {
    avg: 'O(log n)',
    space: 'O(1)',
    note: 'LeetCode 33 二分变体超高频面试题；核心是“局部有序必有一侧成立”',
  },
  code: { java: rotJava, python: rotPython, go: rotGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    mid: { java: 4, python: 4, go: 4 },
    found: { java: 5, python: 5, go: 5 },
    leftOrdered: { java: 7, python: 7, go: 7 },
    rightOrdered: { java: 10, python: 10, go: 9 },
  },
  generateFrames() {
    const nums = [4, 5, 6, 7, 0, 1, 2];
    const target = 0;
    let l = 0;
    let r = nums.length - 1;
    let checks = 0;
    const frames = [];

    const push = (action, badge, desc, step, extra = {}) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '二分次数', primaryVal: checks },
        view: {
          type: 'array-search',
          array: [...nums],
          meta: [`目标 target = ${target}`, `当前搜索区间 [${l} .. ${r}]`],
          activeRange: [l, r],
          ...extra,
        },
      });
    };

    push('info', '初始化', `在旋转数组 [4,5,6,7,0,1,2] 中查找 target = ${target}`, 'init', {
      pointers: { [l]: 'L', [r]: 'R' },
    });

    while (l <= r) {
      const mid = l + Math.floor((r - l) / 2);
      checks++;
      const ptrs = { [l]: 'L', [r]: 'R' };
      ptrs[mid] = mid === l && mid === r ? 'L/M/R' : mid === l ? 'L/M' : mid === r ? 'M/R' : 'mid';
      push('compare', '检查中点', `mid = ${mid}，nums[${mid}] = ${nums[mid]}`, 'mid', {
        comparing: [mid],
        pointers: ptrs,
      });

      if (nums[mid] === target) {
        push('done', '命中目标', `nums[${mid}] == ${target}！仅用 ${checks} 次二分锁定下标 ${mid}`, 'found', {
          found: [mid],
          pointers: { [mid]: '命中' },
        });
        break;
      }

      if (nums[l] <= nums[mid]) {
        if (nums[l] <= target && target < nums[mid]) {
          r = mid - 1;
          push('pivot', '左半有序·命中范围', `左半 [${l}..${mid}] 有序且含 ${target}，右边界收缩到 ${r}`, 'leftOrdered', {
            activeRange: [l, r],
            pointers: { [l]: 'L', [r]: 'R' },
          });
        } else {
          l = mid + 1;
          push('pivot', '左半有序·不在其中', `左半 [${l - 1 - (mid - l)}..${mid}] 有序但不含 ${target}，去右半 [${l}..${r}]`, 'leftOrdered', {
            activeRange: [l, r],
            pointers: { [l]: 'L', [r]: 'R' },
          });
        }
      } else {
        if (nums[mid] < target && target <= nums[r]) {
          l = mid + 1;
          push('pivot', '右半有序·命中范围', `右半有序且含 ${target}，左边界移到 ${l}`, 'rightOrdered', {
            activeRange: [l, r],
            pointers: { [l]: 'L', [r]: 'R' },
          });
        } else {
          r = mid - 1;
          push('pivot', '右半有序·不在其中', `右半 [${mid}..${r + 1}] 有序但不含 ${target}，去左半 [${l}..${r}]`, 'rightOrdered', {
            activeRange: [l, r],
            pointers: { [l]: 'L', [r]: 'R' },
          });
        }
      }
    }

    return frames;
  },
};
