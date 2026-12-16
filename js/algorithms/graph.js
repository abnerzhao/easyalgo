// 图算法：拓扑排序 (LC 207)、Dijkstra 最短路径、并查集 (LC 547)

// ============================================================
// 1. LC 207. 拓扑排序（Kahn 算法 / 课程表）
// ============================================================
const topoJava = [
  'List<Integer> topoSort(int n, int[][] edges) {',
  '    Queue<Integer> q = new LinkedList<>();',
  '    for (int i = 0; i < n; i++) if (inDeg[i] == 0) q.offer(i); // 入度为 0 的先修！',
  '    while (!q.isEmpty()) {',
  '        int u = q.poll(); order.add(u); // 修完课程 u',
  '        for (int v : graph[u]) {',
  '            if (--inDeg[v] == 0) q.offer(v); // 解锁后续依赖课程！',
  '        }',
  '    }',
  '    return order;',
  '}',
].join('\n');

const topoPython = [
  'def topo_sort(n, edges):',
  '    q = deque([i for i in range(n) if in_deg[i] == 0])  # 入度 0 先修',
  '    order = []',
  '    while q:',
  '        u = q.popleft(); order.append(u)  # 修完课程 u',
  '        for v in graph[u]:',
  '            in_deg[v] -= 1',
  '            if in_deg[v] == 0: q.append(v)  # 解锁后续课程',
  '    return order',
].join('\n');

const topoGo = [
  'func topoSort(n int, edges [][]int) []int {',
  '    var q, order []int',
  '    for i := 0; i < n; i++ { if inDeg[i] == 0 { q = append(q, i) } }',
  '    for len(q) > 0 {',
  '        u := q[0]; q = q[1:]; order = append(order, u) // 修完 u',
  '        for _, v := range graph[u] {',
  '            inDeg[v]--; if inDeg[v] == 0 { q = append(q, v) } // 解锁 v',
  '        }',
  '    }',
  '    return order',
  '}',
].join('\n');

export const topologicalSortAlgo = {
  id: 'topological-sort',
  name: '拓扑排序（课程表）',
  enName: 'Topological Sort',
  category: 'graph',
  tag: 'LC 207',
  viewType: 'graph',
  analogy: '🎓 像大学选课：把不需要前置课（入度为 0）的课先修完，每修完一门课，就把依赖它的后续课前置数减 1，减到 0 就解锁下一批课！',
  steps: [
    '统计每个节点的入度 inDegree[]（有多少条有向边指向它）',
    '把所有入度为 0 的节点放进队列（它们没有前置依赖，可直接学习）',
    '弹出节点加入结果，并将其所有邻居入度 -1；邻居入度变 0 即入队解锁',
  ],
  complexity: {
    avg: 'O(V + E)',
    space: 'O(V + E)',
    note: 'DAG（有向无环图）依赖调度与环检测核心算法（LC 207 / LC 210；若最终数量 < V 说明有环）',
  },
  code: { java: topoJava, python: topoPython, go: topoGo },
  lineMap: {
    init: { java: 3, python: 2, go: 3 },
    pop: { java: 5, python: 5, go: 5 },
    unlock: { java: 7, python: 8, go: 7 },
    done: { java: 10, python: 9, go: 10 },
  },
  generateFrames() {
    const nodes = [
      { id: '0', label: 'C0', x: 75, y: 65 },
      { id: '1', label: 'C1', x: 75, y: 165 },
      { id: '2', label: 'C2', x: 235, y: 65 },
      { id: '3', label: 'C3', x: 235, y: 165 },
      { id: '4', label: 'C4', x: 395, y: 115 },
    ];
    const edges = [
      { from: '0', to: '2', directed: true },
      { from: '1', to: '2', directed: true },
      { from: '1', to: '3', directed: true },
      { from: '2', to: '4', directed: true },
      { from: '3', to: '4', directed: true },
    ];
    const adj = { 0: ['2'], 1: ['2', '3'], 2: ['4'], 3: ['4'], 4: [] };
    const inDeg = { 0: 0, 1: 0, 2: 2, 3: 1, 4: 2 };
    const order = [];
    const frames = [];

    const snap = (action, badge, desc, step, activeIds, doneIds) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已修课程', primaryVal: `${order.length}/5` },
        view: {
          type: 'graph',
          width: 470,
          height: 220,
          nodes,
          edges,
          activeIds,
          doneIds: [...doneIds],
          statusList: [
            `入度：${Object.entries(inDeg).map(([k, v]) => `C${k}:${v}`).join('  ')}`,
            `拓扑序：[${order.map((x) => 'C' + x).join(' → ')}]`,
          ],
        },
      });
    };

    const q = ['0', '1'];
    snap('info', '入度 0 入队', 'C0 和 C1 入度为 0（无前置课），率先入队准备修读', 'init', ['0', '1'], []);

    while (q.length) {
      const u = q.shift();
      order.push(u);
      const unlocked = [];
      for (const v of adj[u]) {
        inDeg[v]--;
        if (inDeg[v] === 0) {
          q.push(v);
          unlocked.push(`C${v}`);
        }
      }
      snap(
        unlocked.length ? 'sorted' : 'pivot',
        `修完 C${u}`,
        `弹出并修完 C${u}，相邻课入度 -1${unlocked.length ? `，成功解锁 ${unlocked.join('、')} 入队！` : ''}`,
        unlocked.length ? 'unlock' : 'pop',
        [u, ...unlocked.map((s) => s.slice(1))],
        order
      );
    }

    snap('done', '拓扑完成', `全部 5 门课程修完（无环）！合法拓扑序：${order.map((x) => 'C' + x).join(' → ')}`, 'done', [], order);
    return frames;
  },
};

// ============================================================
// 2. Dijkstra 最短路径算法
// ============================================================
const dijJava = [
  'int[] dijkstra(int n, int start) {',
  '    Arrays.fill(dist, INF); dist[start] = 0;',
  '    pq.offer(new int[]{0, start}); // 小顶堆按距离排序',
  '    while (!pq.isEmpty()) {',
  '        int u = pq.poll()[1]; // 1. 贪心取出距离最近的未确定点',
  '        for (int[] e : graph[u]) {',
  '            int v = e[0], w = e[1];',
  '            if (dist[u] + w < dist[v]) { // 2. 松弛更新更短路径！',
  '                dist[v] = dist[u] + w; pq.offer(new int[]{dist[v], v});',
  '            }',
  '        }',
  '    }',
  '    return dist;',
  '}',
].join('\n');

const dijPython = [
  'def dijkstra(n, start):',
  '    dist = [INF] * n; dist[start] = 0',
  '    pq = [(0, start)]  # 小顶堆按当前距离排序',
  '    while pq:',
  '        d, u = heappop(pq)  # 1. 贪心取最近节点',
  '        for v, w in graph[u]:',
  '            if d + w < dist[v]:  # 2. 松弛更新更短路径',
  '                dist[v] = d + w; heappush(pq, (dist[v], v))',
  '    return dist',
].join('\n');

const dijGo = [
  'func dijkstra(n, start int) []int {',
  '    dist := initInf(n); dist[start] = 0',
  '    pushPQ(pq, 0, start)',
  '    for len(pq) > 0 {',
  '        u := popMinPQ(pq) // 1. 贪心取最近节点',
  '        for _, e := range graph[u] {',
  '            if dist[u]+e.w < dist[e.v] { // 2. 松弛更新',
  '                dist[e.v] = dist[u] + e.w; pushPQ(pq, dist[e.v], e.v)',
  '            }',
  '        }',
  '    }',
  '    return dist',
  '}',
].join('\n');

export const dijkstraAlgo = {
  id: 'dijkstra',
  name: 'Dijkstra 最短路径',
  enName: 'Dijkstra Shortest Path',
  category: 'graph',
  tag: '图论核心',
  viewType: 'graph',
  analogy: '🗺️ 像高德地图导航：从起点 A 出发，每次挑“当前已知离 A 最近”的路口锁定，再用它去抄近路刷新周围路口的距离（松弛），步步逼近全局最短！',
  steps: [
    '初始化 dist[起点] = 0，其余所有节点距离为 ∞',
    '每轮贪心挑出距离最小且未锁定的节点 u（确定它的最短路已无法更短）',
    '遍历 u 的邻居 v：若 dist[u] + 边权 < dist[v]，就“松弛”更新 dist[v]',
  ],
  complexity: {
    avg: 'O((V + E) log V)',
    space: 'O(V + E)',
    note: '非负权图单源最短路径标杆算法（LC 743 网络延迟时间核心模板）',
  },
  code: { java: dijJava, python: dijPython, go: dijGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    pick: { java: 5, python: 5, go: 5 },
    relax: { java: 9, python: 8, go: 8 },
    done: { java: 13, python: 9, go: 12 },
  },
  generateFrames() {
    const nodes = [
      { id: 'A', label: 'A', x: 65, y: 112 },
      { id: 'B', label: 'B', x: 190, y: 45 },
      { id: 'C', label: 'C', x: 190, y: 180 },
      { id: 'D', label: 'D', x: 325, y: 45 },
      { id: 'E', label: 'E', x: 405, y: 145 },
    ];
    const edges = [
      { from: 'A', to: 'B', weight: 4, directed: true },
      { from: 'A', to: 'C', weight: 2, directed: true },
      { from: 'C', to: 'B', weight: 1, directed: true },
      { from: 'B', to: 'D', weight: 3, directed: true },
      { from: 'C', to: 'E', weight: 8, directed: true },
      { from: 'D', to: 'E', weight: 1, directed: true },
    ];
    const adj = {
      A: [['B', 4], ['C', 2]],
      B: [['D', 3]],
      C: [['B', 1], ['E', 8]],
      D: [['E', 1]],
      E: [],
    };
    const dist = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity };
    const locked = new Set();
    const frames = [];

    const fmtDist = () =>
      Object.entries(dist)
        .map(([k, v]) => `${k}:${v === Infinity ? '∞' : v}`)
        .join('  ');

    const snap = (action, badge, desc, step, activeIds) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: 'A→E 最短', primaryVal: dist.E === Infinity ? '∞' : dist.E },
        view: {
          type: 'graph',
          width: 470,
          height: 220,
          nodes,
          edges,
          activeIds,
          doneIds: Array.from(locked),
          statusList: [`dist[]：${fmtDist()}`],
        },
      });
    };

    snap('info', '初始化起点 A', '起点 dist[A] = 0，其余节点距离为 ∞，准备贪心松弛', 'init', ['A']);

    while (locked.size < 5) {
      let u = null;
      for (const id of Object.keys(dist)) {
        if (!locked.has(id) && (u === null || dist[id] < dist[u])) u = id;
      }
      if (u === null || dist[u] === Infinity) break;
      locked.add(u);
      snap('pivot', `锁定最近点 ${u}`, `未锁定节点中 ${u} 距离最小（dist[${u}]=${dist[u]}），锁定其最短路`, 'pick', [u]);

      const relaxed = [];
      for (const [v, w] of adj[u]) {
        if (dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          relaxed.push(`${v}→${dist[v]}`);
        }
      }
      if (relaxed.length) {
        snap('sorted', `松弛邻居`, `经由 ${u} 抄近路更新：${relaxed.join('，')}`, 'relax', [u]);
      }
    }

    snap('done', '最短路完成', `全部锁定！A → E 最短路径为 A→C→B→D→E，总距离 = ${dist.E}！`, 'done', ['E']);
    return frames;
  },
};

// ============================================================
// 3. LC 547. 并查集（Union-Find / 省份数量）
// ============================================================
const ufJava = [
  'int find(int x) {',
  '    if (parent[x] != x) parent[x] = find(parent[x]); // 路径压缩！',
  '    return parent[x];',
  '}',
  'void union(int a, int b) {',
  '    int ra = find(a), rb = find(b);',
  '    if (ra != rb) { parent[ra] = rb; components--; } // 合并两派，分量减 1',
  '}',
].join('\n');

const ufPython = [
  'def find(x):',
  '    if parent[x] != x: parent[x] = find(parent[x])  # 路径压缩',
  '    return parent[x]',
  'def union(a, b):',
  '    ra, rb = find(a), find(b)',
  '    if ra != rb: parent[ra] = rb; components -= 1   # 合并两个阵营',
].join('\n');

const ufGo = [
  'func find(x int) int {',
  '    if parent[x] != x { parent[x] = find(parent[x]) } // 路径压缩',
  '    return parent[x]',
  '}',
  'func union(a, b int) {',
  '    ra, rb := find(a), find(b)',
  '    if ra != rb { parent[ra] = rb; components-- } // 合并两派',
  '}',
].join('\n');

export const unionFindAlgo = {
  id: 'union-find',
  name: '并查集（Union-Find）',
  enName: 'Union-Find (DSU)',
  category: 'graph',
  tag: 'LC 547',
  viewType: 'graph',
  analogy: '🤝 像武林门派合并：最初 5 个人各自为派（自己是自己掌门）；每有两人结盟，就找各自的掌门合为一派，并让徒弟直接认总掌门（路径压缩），O(1) 查是否同门！',
  steps: [
    '初始化 parent[i] = i，每个节点各自成派，连通分量 count = n',
    'find(x) 找掌门并做路径压缩（让沿途节点直接挂到总掌门下）',
    'union(a, b) 合并两个不同门派，每成功合并一次，连通分量 count - 1',
  ],
  complexity: {
    avg: '均摊 O(α(n)) ≈ O(1)',
    space: 'O(n)',
    note: '动态连通性、朋友圈/省份数量（LC 547）、Kruskal 最小生成树必备神器',
  },
  code: { java: ufJava, python: ufPython, go: ufGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    union: { java: 7, python: 6, go: 7 },
    same: { java: 6, python: 5, go: 6 },
    done: { java: 8, python: 6, go: 8 },
  },
  generateFrames() {
    const nodes = [
      { id: '0', label: '0', x: 80, y: 65 },
      { id: '1', label: '1', x: 210, y: 65 },
      { id: '2', label: '2', x: 145, y: 170 },
      { id: '3', label: '3', x: 350, y: 65 },
      { id: '4', label: '4', x: 350, y: 170 },
    ];
    const parent = [0, 1, 2, 3, 4];
    const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    let components = 5;
    const builtEdges = [];
    const frames = [];

    const snap = (action, badge, desc, step, activeIds) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '连通分量', primaryVal: components },
        view: {
          type: 'graph',
          width: 450,
          height: 220,
          nodes,
          edges: builtEdges.map((e) => ({ ...e })),
          activeIds,
          doneIds: [],
          statusList: [`parent[]：${parent.map((p, i) => `${i}→${p}`).join('  ')}`, `独立连通分量数 = ${components}`],
        },
      });
    };

    snap('info', '各自独立 (5派)', '5 个节点初始各自独立，parent = [0,1,2,3,4]，连通分量 = 5', 'init', []);

    const ops = [[0, 1], [1, 2], [3, 4], [0, 2]];
    for (const [a, b] of ops) {
      const ra = find(a);
      const rb = find(b);
      if (ra !== rb) {
        parent[ra] = rb;
        components--;
        builtEdges.push({ from: String(a), to: String(b), directed: false });
        snap('sorted', `union(${a}, ${b})`, `合并节点 ${a}(掌门${ra}) 与 ${b}(掌门${rb})，连通分量降为 ${components}`, 'union', [String(a), String(b)]);
      } else {
        snap('compare', `${a},${b} 已同门`, `find(${a}) == find(${b}) == ${ra}，已在同一连通分量中，无需重复合并！`, 'same', [String(a), String(b)]);
      }
    }

    snap('done', '合并完成', `最终形成 ${components} 个独立连通分量：{0, 1, 2} 与 {3, 4}！`, 'done', []);
    return frames;
  },
};
