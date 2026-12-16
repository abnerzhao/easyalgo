// 二叉树：层序遍历 (LC 102)、翻转二叉树 (LC 226)、二叉树的最大深度 (LC 104)

// ============================================================
// 1. LC 102. 二叉树的层序遍历 (Binary Tree Level Order)
// ============================================================
const loJava = [
  'List<List<Integer>> levelOrder(TreeNode root) {',
  '    Queue<TreeNode> q = new LinkedList<>();',
  '    if (root != null) q.offer(root);',
  '    while (!q.isEmpty()) {',
  '        int size = q.size(); // 锁住当前这一层的节点个数',
  '        List<Integer> level = new ArrayList<>();',
  '        for (int i = 0; i < size; i++) {',
  '            TreeNode node = q.poll(); level.add(node.val);',
  '            if (node.left != null) q.offer(node.left);',
  '            if (node.right != null) q.offer(node.right);',
  '        }',
  '        res.add(level);',
  '    }',
  '    return res;',
  '}',
].join('\n');

const loPython = [
  'def level_order(root):',
  '    q = deque([root]) if root else deque()',
  '    res = []',
  '    while q:',
  '        level = []',
  '        for _ in range(len(q)):  # 锁住当前层节点个数',
  '            node = q.popleft(); level.append(node.val)',
  '            if node.left: q.append(node.left)',
  '            if node.right: q.append(node.right)',
  '        res.append(level)',
  '    return res',
].join('\n');

const loGo = [
  'func levelOrder(root *TreeNode) [][]int {',
  '    if root == nil { return nil }',
  '    q := []*TreeNode{root}',
  '    var res [][]int',
  '    for len(q) > 0 {',
  '        size, level := len(q), []int{}',
  '        for i := 0; i < size; i++ {',
  '            node := q[0]; q = q[1:]; level = append(level, node.Val)',
  '            if node.Left != nil { q = append(q, node.Left) }',
  '            if node.Right != nil { q = append(q, node.Right) }',
  '        }',
  '        res = append(res, level)',
  '    }',
  '    return res',
  '}',
].join('\n');

export const levelOrderAlgo = {
  id: 'level-order',
  name: '二叉树层序遍历',
  enName: 'Level Order Traversal',
  category: 'tree',
  tag: 'LC 102',
  viewType: 'binary-tree',
  analogy: '🏢 像按楼层查寝：从 1 楼（根节点）开始，把当前楼层所有人点完名，顺手把他们下一层的左右孩子放进队列，下一轮就刚好点完 2 楼！',
  steps: [
    '把根节点放入队列 Queue',
    '每轮先记下当前队列长度 size（这就是本层的全部节点数）',
    '循环弹出 size 个节点收集进本层列表，同时把它们的左右孩子入队',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(n)',
    note: '二叉树 BFS 必考模板题（LC 102），衍生出右视图、锯齿遍历等十余道题',
  },
  code: { java: loJava, python: loPython, go: loGo },
  lineMap: {
    init: { java: 3, python: 2, go: 3 },
    visit: { java: 8, python: 7, go: 8 },
    levelDone: { java: 12, python: 10, go: 12 },
    done: { java: 14, python: 11, go: 14 },
  },
  generateFrames() {
    // 堆下标表示树：[3, 9, 20, null, null, 15, 7]
    const tree = [3, 9, 20, null, null, 15, 7];
    const visited = [];
    const levels = [];
    const frames = [];

    const snap = (action, badge, desc, step, activeIdx, queueVals) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已完成层数', primaryVal: levels.length },
        view: {
          type: 'binary-tree',
          nodes: [...tree],
          activeIdx,
          doneIndices: [...visited],
          info: `队列 Queue: [${queueVals.join(', ')}] ｜ 结果: ${levels.length ? levels.map((l) => `[${l.join(',')}]`).join(' ') : '[]'}`,
        },
      });
    };

    const q = [0];
    snap('info', '根入队', '根节点 3 入队，准备按层从上到下遍历二叉树', 'init', 0, [3]);

    while (q.length > 0) {
      const size = q.length;
      const curLevel = [];
      for (let i = 0; i < size; i++) {
        const idx = q.shift();
        visited.push(idx);
        curLevel.push(tree[idx]);
        const l = 2 * idx + 1;
        const r = 2 * idx + 2;
        if (l < tree.length && tree[l] !== null) q.push(l);
        if (r < tree.length && tree[r] !== null) q.push(r);
        snap(
          'pivot',
          `访问节点 ${tree[idx]}`,
          `弹出队头 ${tree[idx]} 加入本层，并将其非空子节点入队`,
          'visit',
          idx,
          q.map((k) => tree[k])
        );
      }
      levels.push(curLevel);
      snap(
        'sorted',
        `第 ${levels.length} 层完成`,
        `第 ${levels.length} 层收集完毕：[${curLevel.join(', ')}]`,
        'levelDone',
        -1,
        q.map((k) => tree[k])
      );
    }

    snap('done', '遍历完成', `层序遍历完成！共 ${levels.length} 层：[[3], [9,20], [15,7]]`, 'done', -1, []);
    return frames;
  },
};

// ============================================================
// 2. LC 226. 翻转二叉树 (Invert Binary Tree)
// ============================================================
const invJava = [
  'TreeNode invertTree(TreeNode root) {',
  '    if (root == null) return null;',
  '    // 交换当前节点的左右子树',
  '    TreeNode tmp = root.left;',
  '    root.left = root.right;',
  '    root.right = tmp;',
  '    invertTree(root.left);  // 递归翻转左子树',
  '    invertTree(root.right); // 递归翻转右子树',
  '    return root;',
  '}',
].join('\n');

const invPython = [
  'def invert_tree(root):',
  '    if not root: return None',
  '    # 交换当前节点的左右子树',
  '    root.left, root.right = root.right, root.left',
  '    invert_tree(root.left)',
  '    invert_tree(root.right)',
  '    return root',
].join('\n');

const invGo = [
  'func invertTree(root *TreeNode) *TreeNode {',
  '    if root == nil { return nil }',
  '    // 交换当前节点的左右子树',
  '    root.Left, root.Right = root.Right, root.Left',
  '    invertTree(root.Left)',
  '    invertTree(root.Right)',
  '    return root',
  '}',
].join('\n');

export const invertTreeAlgo = {
  id: 'invert-tree',
  name: '翻转二叉树',
  enName: 'Invert Binary Tree',
  category: 'tree',
  tag: 'LC 226',
  viewType: 'binary-tree',
  analogy: '🪞 像给二叉树照镜子：只要把每一个节点的左孩子和右孩子互换位置，整棵树就自然完成了左右镜像翻转！',
  steps: [
    '遇到空节点直接返回',
    '把当前节点的 left 和 right 指针互换',
    '递归对左子树、右子树做同样操作，直到所有节点翻转完毕',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(h)',
    note: 'Homebrew 作者当年面试名梗题（LC 226），递归思维极佳启蒙题',
  },
  code: { java: invJava, python: invPython, go: invGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    swap: { java: 5, python: 4, go: 4 },
    done: { java: 9, python: 7, go: 7 },
  },
  generateFrames() {
    // 完整 3 层树 [4, 2, 7, 1, 3, 6, 9]
    const tree = [4, 2, 7, 1, 3, 6, 9];
    const done = [];
    const frames = [];

    const snap = (action, badge, desc, step, activeIdx, swapPair = []) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已翻转子树', primaryVal: done.length },
        view: {
          type: 'binary-tree',
          nodes: [...tree],
          activeIdx,
          swapIndices: swapPair,
          doneIndices: [...done],
          info: `当前层序：[${tree.join(', ')}]`,
        },
      });
    };

    snap('info', '初始二叉树', '准备对满二叉树 [4, 2, 7, 1, 3, 6, 9] 做镜像翻转', 'init', 0);

    // 1. 翻转根节点 4 的左右子树（整棵子树互换：1<->2 以及 3,4 <-> 5,6）
    [tree[1], tree[2]] = [tree[2], tree[1]];
    [tree[3], tree[5]] = [tree[5], tree[3]];
    [tree[4], tree[6]] = [tree[6], tree[4]];
    done.push(0);
    snap('swap', '翻转节点 4', '交换节点 4 的左右子树（2 子树 与 7 子树整体互换）', 'swap', 0, [1, 2]);

    // 2. 翻转节点 7（当前下标 1）的左右孩子（下标 3 和 4）
    [tree[3], tree[4]] = [tree[4], tree[3]];
    done.push(1, 3, 4);
    snap('swap', '翻转节点 7', '交换节点 7 的左右孩子（6 与 9 互换）', 'swap', 1, [3, 4]);

    // 3. 翻转节点 2（当前下标 2）的左右孩子（下标 5 和 6）
    [tree[5], tree[6]] = [tree[6], tree[5]];
    done.push(2, 5, 6);
    snap('swap', '翻转节点 2', '交换节点 2 的左右孩子（1 与 3 互换）', 'swap', 2, [5, 6]);

    snap('done', '翻转完成', `整棵树镜像翻转完成！结果：[${tree.join(', ')}]`, 'done', -1);
    return frames;
  },
};

// ============================================================
// 3. LC 104. 二叉树的最大深度 (Maximum Depth of Binary Tree)
// ============================================================
const mdJava = [
  'int maxDepth(TreeNode root) {',
  '    if (root == null) return 0;      // 空节点深度为 0',
  '    int left = maxDepth(root.left);  // 递归算左子树深度',
  '    int right = maxDepth(root.right);// 递归算右子树深度',
  '    return Math.max(left, right) + 1;// 当前深度 = 较高子树 + 1',
  '}',
].join('\n');

const mdPython = [
  'def max_depth(root):',
  '    if not root: return 0            # 空节点深度为 0',
  '    left = max_depth(root.left)',
  '    right = max_depth(root.right)',
  '    return max(left, right) + 1      # 较高子树 + 1',
].join('\n');

const mdGo = [
  'func maxDepth(root *TreeNode) int {',
  '    if root == nil { return 0 }      // 空节点深度为 0',
  '    left := maxDepth(root.Left)',
  '    right := maxDepth(root.Right)',
  '    return max(left, right) + 1      // 较高子树 + 1',
  '}',
].join('\n');

export const maxDepthAlgo = {
  id: 'max-depth',
  name: '二叉树最大深度',
  enName: 'Max Depth of Tree',
  category: 'tree',
  tag: 'LC 104',
  viewType: 'binary-tree',
  analogy: '📏 像量一棵大树有多高：先问左树枝多高、再问右树枝多高，取更高的那一侧加上自己这一层（+1），自底向上层层汇报！',
  steps: [
    '递归出口：空节点返回深度 0',
    '后序递归：先分别算出左子树深度 left 与右子树深度 right',
    '汇总上报：当前子树深度 = max(left, right) + 1',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(h)',
    note: '后序 DFS“自底向上汇总信息”的最简模板（LC 104）',
  },
  code: { java: mdJava, python: mdPython, go: mdGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    leaf: { java: 5, python: 5, go: 5 },
    merge: { java: 5, python: 5, go: 5 },
    done: { java: 5, python: 5, go: 5 },
  },
  generateFrames() {
    const tree = [3, 9, 20, null, null, 15, 7];
    const badges = {};
    const done = [];
    const frames = [];

    const snap = (action, badge, desc, step, activeIdx, maxD) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '当前深度', primaryVal: maxD },
        view: {
          type: 'binary-tree',
          nodes: [...tree],
          activeIdx,
          doneIndices: [...done],
          nodeBadges: { ...badges },
          info: '后序 DFS：先算叶子节点高度，再层层向上汇总 max(left, right) + 1',
        },
      });
    };

    snap('info', '开始后序遍历', '求二叉树 [3, 9, 20, null, null, 15, 7] 的最大深度', 'init', 0, 0);

    function dfs(idx) {
      if (idx >= tree.length || tree[idx] === null) return 0;
      const l = dfs(2 * idx + 1);
      const r = dfs(2 * idx + 2);
      const h = Math.max(l, r) + 1;
      badges[idx] = `h=${h}`;
      done.push(idx);
      const isRoot = idx === 0;
      snap(
        isRoot ? 'done' : 'sorted',
        isRoot ? `最大深度 = ${h}` : `节点 ${tree[idx]} → h=${h}`,
        `节点 ${tree[idx]}：左高=${l}, 右高=${r} → max(${l}, ${r}) + 1 = ${h}`,
        isRoot ? 'done' : l === 0 && r === 0 ? 'leaf' : 'merge',
        idx,
        h
      );
      return h;
    }

    dfs(0);
    return frames;
  },
};

// ============================================================
// 4. LC 700. 二叉搜索树中的搜索 (BST Search)
// ============================================================
const bstJava = [
  'TreeNode searchBST(TreeNode root, int val) {',
  '    while (root != null) {',
  '        if (root.val == val) return root; // 命中目标！',
  '        // 左子树全比根小，右子树全比根大 → 每次直接砍掉一半！',
  '        root = (val < root.val) ? root.left : root.right;',
  '    }',
  '    return null;',
  '}',
].join('\n');

const bstPython = [
  'def search_bst(root, val):',
  '    while root:',
  '        if root.val == val: return root  # 命中目标！',
  '        # 左小右大，每次直接往一侧走',
  '        root = root.left if val < root.val else root.right',
  '    return None',
].join('\n');

const bstGo = [
  'func searchBST(root *TreeNode, val int) *TreeNode {',
  '    for root != nil {',
  '        if root.Val == val { return root } // 命中目标！',
  '        if val < root.Val { root = root.Left } else { root = root.Right }',
  '    }',
  '    return nil',
  '}',
].join('\n');

export const bstSearchAlgo = {
  id: 'bst-search',
  name: '二叉搜索树查找',
  enName: 'BST Search',
  category: 'tree',
  tag: 'LC 700',
  viewType: 'binary-tree',
  analogy: '🧭 二叉搜索树就是“长成树形的二分查找”：每个节点左边全比它小、右边全比它大，找数字时一路比大小往左或往右拐，几步直达！',
  steps: [
    '从根节点出发，比较目标值 val 与当前节点 root.val',
    '若相等直接命中返回；若 val < root.val 往左子树走，否则往右子树走',
    '每步排除整整一半子树，平衡 BST 查找仅需 O(log n)',
  ],
  complexity: {
    avg: 'O(log n)',
    space: 'O(1)',
    note: 'BST 核心性质：中序遍历结果严格递增（LC 700 / LC 98 验证 BST 必考）',
  },
  code: { java: bstJava, python: bstPython, go: bstGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    step: { java: 5, python: 5, go: 4 },
    found: { java: 3, python: 3, go: 3 },
  },
  generateFrames() {
    const tree = [8, 4, 12, 2, 6, 10, 14];
    const target = 6;
    const path = [];
    const frames = [];

    let cur = 0;
    frames.push({
      action: 'info',
      badge: `查找 ${target}`,
      desc: `在二叉搜索树中查找目标值 ${target}，从根节点 8 开始`,
      step: 'init',
      stats: { primaryLabel: '比较次数', primaryVal: 0 },
      view: { type: 'binary-tree', nodes: [...tree], activeIdx: 0, doneIndices: [], info: `目标 val = ${target}` },
    });

    let cmp = 0;
    while (cur < tree.length && tree[cur] !== null) {
      cmp++;
      if (tree[cur] === target) {
        path.push(cur);
        frames.push({
          action: 'done',
          badge: '命中节点 6',
          desc: `当前节点值 == ${target}，查找成功！共比较 ${cmp} 次定位下标 ${cur}`,
          step: 'found',
          stats: { primaryLabel: '比较次数', primaryVal: cmp },
          view: { type: 'binary-tree', nodes: [...tree], activeIdx: cur, doneIndices: [...path], info: `命中目标 ${target}（路径：8 → 4 → 6）` },
        });
        break;
      }
      const goLeft = target < tree[cur];
      const next = goLeft ? 2 * cur + 1 : 2 * cur + 2;
      path.push(cur);
      frames.push({
        action: 'pivot',
        badge: goLeft ? '往左子树' : '往右子树',
        desc: `${target} ${goLeft ? '<' : '>'} ${tree[cur]}，剪掉${goLeft ? '右' : '左'}子树，前往节点 ${tree[next]}`,
        step: 'step',
        stats: { primaryLabel: '比较次数', primaryVal: cmp },
        view: { type: 'binary-tree', nodes: [...tree], activeIdx: cur, doneIndices: [...path], info: `比较 ${target} 与 ${tree[cur]} → 向${goLeft ? '左' : '右'}走` },
      });
      cur = next;
    }

    return frames;
  },
};

// ============================================================
// 5. LC 236. 二叉树的最近公共祖先 (LCA)
// ============================================================
const lcaJava = [
  'TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {',
  '    if (root == null || root == p || root == q) return root;',
  '    TreeNode left  = lowestCommonAncestor(root.left, p, q);',
  '    TreeNode right = lowestCommonAncestor(root.right, p, q);',
  '    // 左右子树各找到一个 → 当前 root 就是最近公共祖先！',
  '    if (left != null && right != null) return root;',
  '    return left != null ? left : right; // 否则把找到的那一侧往上传',
  '}',
].join('\n');

const lcaPython = [
  'def lowest_common_ancestor(root, p, q):',
  '    if not root or root == p or root == q: return root',
  '    left  = lowest_common_ancestor(root.left, p, q)',
  '    right = lowest_common_ancestor(root.right, p, q)',
  '    # 左右各找到一个 → 当前 root 就是最近公共祖先！',
  '    if left and right: return root',
  '    return left or right',
].join('\n');

const lcaGo = [
  'func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {',
  '    if root == nil || root == p || root == q { return root }',
  '    left  := lowestCommonAncestor(root.Left, p, q)',
  '    right := lowestCommonAncestor(root.Right, p, q)',
  '    if left != nil && right != nil { return root } // 左右汇合！',
  '    if left != nil { return left }',
  '    return right',
  '}',
].join('\n');

export const lcaTreeAlgo = {
  id: 'lca-tree',
  name: '最近公共祖先（LCA）',
  enName: 'Lowest Common Ancestor',
  category: 'tree',
  tag: 'LC 236',
  viewType: 'binary-tree',
  analogy: '🤝 像家族群里找两个人最近的共同长辈：后序递归让每个人向上汇报“我这支有没有见到 p 或 q”；谁第一个同时收到左娃和右娃的“见到了”，谁就是最近公共祖先！',
  steps: [
    '遇到空节点返回 null；遇到 p 或 q 直接把自己往上报',
    '后序递归分别收集左子树回报 left 与右子树回报 right',
    '若 left 和 right 均非空，说明 p、q 分布两侧，当前节点即 LCA；否则把非空那侧继续往上传',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(h)',
    note: '大厂二叉树面试第一神题（LC 236），后序自底向上汇报的巅峰应用',
  },
  code: { java: lcaJava, python: lcaPython, go: lcaGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    hit: { java: 2, python: 2, go: 2 },
    merge: { java: 6, python: 6, go: 5 },
    bubble: { java: 7, python: 7, go: 6 },
  },
  generateFrames() {
    const tree = [3, 5, 1, 6, 2, 0, 8]; // 找 p=6(idx 3) 和 q=2(idx 4) -> LCA = 5(idx 1)
    const frames = [];

    frames.push({
      action: 'info',
      badge: '目标 p=6, q=2',
      desc: '在二叉树中寻找节点 6 与节点 2 的最近公共祖先（LCA）',
      step: 'init',
      stats: { primaryLabel: '目标节点', primaryVal: '6 & 2' },
      view: { type: 'binary-tree', nodes: [...tree], activeIdx: 0, swapIndices: [3, 4], info: '橙色标记为目标节点 p=6 与 q=2' },
    });

    frames.push({
      action: 'pivot',
      badge: '左支命中 p=6',
      desc: '递归到节点 6（命中 p），直接把 6 向上汇报给父节点 5',
      step: 'hit',
      stats: { primaryLabel: '左支回报', primaryVal: 6 },
      view: { type: 'binary-tree', nodes: [...tree], activeIdx: 3, doneIndices: [3], nodeBadges: { 3: '回报6' }, info: '节点 5 收到左子树回报 = 6' },
    });

    frames.push({
      action: 'pivot',
      badge: '右支命中 q=2',
      desc: '递归到节点 2（命中 q），直接把 2 向上汇报给父节点 5',
      step: 'hit',
      stats: { primaryLabel: '右支回报', primaryVal: 2 },
      view: { type: 'binary-tree', nodes: [...tree], activeIdx: 4, doneIndices: [3, 4], nodeBadges: { 3: '回报6', 4: '回报2' }, info: '节点 5 收到右子树回报 = 2' },
    });

    frames.push({
      action: 'sorted',
      badge: '在节点 5 汇合！',
      desc: '节点 5 同时收到 left=6 与 right=2！锁定最近公共祖先 = 5，并继续向上汇报',
      step: 'merge',
      stats: { primaryLabel: '锁定 LCA', primaryVal: 5 },
      view: { type: 'binary-tree', nodes: [...tree], activeIdx: 1, doneIndices: [1, 3, 4], nodeBadges: { 1: 'LCA=5', 3: '6', 4: '2' }, info: 'left != null && right != null → 返回节点 5！' },
    });

    frames.push({
      action: 'done',
      badge: '返回答案 5',
      desc: '根节点 3 收到左支回报 5、右支回报 null，最终返回最近公共祖先 = 5！',
      step: 'bubble',
      stats: { primaryLabel: '最终 LCA', primaryVal: 5 },
      view: { type: 'binary-tree', nodes: [...tree], activeIdx: 1, doneIndices: [1, 3, 4], nodeBadges: { 1: 'LCA=5' }, info: '最终答案：LCA(6, 2) = 5' },
    });

    return frames;
  },
};

// ============================================================
// 6. LC 208. 字典树 Trie（前缀树）
// ============================================================
const trieJava = [
  'void insert(String word) {',
  '    TrieNode cur = root;',
  '    for (char c : word.toCharArray()) {',
  '        if (cur.children[c - \'a\'] == null) cur.children[c - \'a\'] = new TrieNode();',
  '        cur = cur.children[c - \'a\']; // 沿着字符路径往下走',
  '    }',
  '    cur.isEnd = true; // 标记单词结束',
  '}',
  'boolean startsWith(String prefix) {',
  '    TrieNode cur = root;',
  '    for (char c : prefix.toCharArray()) {',
  '        if (cur.children[c - \'a\'] == null) return false;',
  '        cur = cur.children[c - \'a\'];',
  '    }',
  '    return true; // 顺着前缀走到底，存在该前缀！',
  '}',
].join('\n');

const triePython = [
  'def insert(word):',
  '    cur = root',
  '    for c in word:',
  '        if c not in cur.children: cur.children[c] = TrieNode()',
  '        cur = cur.children[c]  # 沿字符路径往下走',
  '    cur.is_end = True          # 标记单词结束',
  'def starts_with(prefix):',
  '    cur = root',
  '    for c in prefix:',
  '        if c not in cur.children: return False',
  '        cur = cur.children[c]',
  '    return True',
].join('\n');

const trieGo = [
  'func (t *Trie) Insert(word string) {',
  '    cur := t.root',
  '    for _, c := range word {',
  '        if cur.next[c-\'a\'] == nil { cur.next[c-\'a\'] = &Node{} }',
  '        cur = cur.next[c-\'a\']',
  '    }',
  '    cur.isEnd = true // 标记单词结束',
  '}',
  'func (t *Trie) StartsWith(prefix string) bool {',
  '    cur := t.root',
  '    for _, c := range prefix {',
  '        if cur.next[c-\'a\'] == nil { return false }',
  '        cur = cur.next[c-\'a\']',
  '    }',
  '    return true',
  '}',
].join('\n');

export const triePrefixAlgo = {
  id: 'trie-prefix',
  name: '字典树（Trie 前缀树）',
  enName: 'Trie (Prefix Tree)',
  category: 'tree',
  tag: 'LC 208',
  viewType: 'graph',
  analogy: '🔤 像搜索框的“自动补全”：把 "cat" 和 "car" 存进树里时，公共前缀 "c → a" 只存一份共享路径，查前缀 "ca" 只需走 2 步 O(L) 秒出！',
  steps: [
    '根节点为空，每条边/子节点代表一个字符',
    '插入单词时沿字符顺藤摸瓜：有节点就复用，没有就新建，末尾打上 isEnd 结束标记',
    '查询前缀只需顺着前缀字符走到底，复杂度只与单词长度 L 有关，与词库总量无关',
  ],
  complexity: {
    avg: 'O(L)',
    space: 'O(字符总数)',
    note: '搜索引擎自动补全、拼写检查、敏感词过滤、IP 路由表核心数据结构（LC 208）',
  },
  code: { java: trieJava, python: triePython, go: trieGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    insert: { java: 5, python: 5, go: 5 },
    endWord: { java: 7, python: 6, go: 7 },
    prefixOk: { java: 15, python: 12, go: 15 },
  },
  generateFrames() {
    const allNodes = [
      { id: 'root', label: '根', x: 240, y: 26 },
      { id: 'c', label: 'c', x: 145, y: 84 },
      { id: 'd', label: 'd', x: 335, y: 84 },
      { id: 'ca', label: 'a', x: 145, y: 144 },
      { id: 'do', label: 'o', x: 335, y: 144 },
      { id: 'cat', label: 't*', x: 90, y: 204 },
      { id: 'car', label: 'r*', x: 200, y: 204 },
      { id: 'dog', label: 'g*', x: 335, y: 204 },
    ];
    const allEdges = [
      { from: 'root', to: 'c', directed: true },
      { from: 'root', to: 'd', directed: true },
      { from: 'c', to: 'ca', directed: true },
      { from: 'd', to: 'do', directed: true },
      { from: 'ca', to: 'cat', directed: true },
      { from: 'ca', to: 'car', directed: true },
      { from: 'do', to: 'dog', directed: true },
    ];

    const frames = [];
    const snap = (action, badge, desc, step, presentIds, activeIds, doneIds, statusList) => {
      const pSet = new Set(presentIds);
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已建节点', primaryVal: presentIds.length },
        view: {
          type: 'graph',
          width: 480,
          height: 234,
          nodes: allNodes.filter((n) => pSet.has(n.id)),
          edges: allEdges.filter((e) => pSet.has(e.from) && pSet.has(e.to)),
          activeIds,
          doneIds,
          statusList,
        },
      });
    };

    snap('info', '空字典树', '初始化空 Trie（仅含根节点），准备插入 "cat"、"car"、"dog" 并查询前缀 "ca"', 'init', ['root'], ['root'], [], ['带 * 表示完整单词结束 (isEnd=true)']);
    snap('pivot', '插入 "cat"', '沿路径 根 → c → a → t* 创建节点，标记 "cat" 结束', 'endWord', ['root', 'c', 'ca', 'cat'], ['cat'], ['c', 'ca', 'cat'], ['已存单词：cat']);
    snap('pivot', '插入 "car"', '复用已有前缀 c → a！只需在 a 下新建分支 r*，极大节省空间', 'endWord', ['root', 'c', 'ca', 'cat', 'car'], ['car'], ['c', 'ca', 'cat', 'car'], ['已存单词：cat, car（共享前缀 ca）']);
    snap('pivot', '插入 "dog"', '从根新建分支 d → o → g*，标记 "dog" 结束', 'endWord', ['root', 'c', 'ca', 'cat', 'car', 'd', 'do', 'dog'], ['dog'], ['cat', 'car', 'dog'], ['已存单词：cat, car, dog']);
    snap('done', 'startsWith("ca") → true', '查询前缀 "ca"：顺着 根 → c → a 仅走 2 步即命中，返回 true！', 'prefixOk', ['root', 'c', 'ca', 'cat', 'car', 'd', 'do', 'dog'], ['c', 'ca'], ['root', 'c', 'ca'], ['startsWith("ca") = true（O(2) 秒查）']);
    return frames;
  },
};

// ============================================================
// 7. 红黑树 (Red-Black Tree - 插入变色与左旋)
// ============================================================
const rbJava = [
  'void insertFixup(Node z) {',
  '    // 新节点默认染红，只有父节点也是红时才违反红黑性质！',
  '    while (z.parent != null && z.parent.color == RED) {',
  '        Node u = uncle(z); // 看叔叔节点的颜色',
  '        if (u != null && u.color == RED) {',
  '            z.parent.color = BLACK; u.color = BLACK; // 情况1：父叔变黑',
  '            z.parent.parent.color = RED; z = z.parent.parent;',
  '        } else {',
  '            rotateLeft(z.parent.parent);             // 情况2：叔黑则左旋+变色',
  '            z.parent.color = BLACK; z.parent.left.color = RED;',
  '        }',
  '    }',
  '    root.color = BLACK; // 性质1：根节点永远是黑色',
  '}',
].join('\n');

const rbPython = [
  'def insert_fixup(z):',
  '    # 新节点默认染红，仅父节点也是红时修复',
  '    while z.parent and z.parent.color == RED:',
  '        u = uncle(z)',
  '        if u and u.color == RED:       # 情况1：叔红 → 父叔染黑，祖父染红',
  '            z.parent.color = u.color = BLACK',
  '            z.parent.parent.color = RED; z = z.parent.parent',
  '        else:                          # 情况2：叔黑 → 旋转 + 变色',
  '            rotate_left(z.parent.parent)',
  '            z.parent.color = BLACK; z.parent.left.color = RED',
  '    root.color = BLACK  # 根节点永远为黑',
].join('\n');

const rbGo = [
  'func insertFixup(z *Node) {',
  '    // 新节点默认染红，仅父节点为红时触发修复',
  '    for z.parent != nil && z.parent.color == RED {',
  '        u := uncle(z)',
  '        if u != nil && u.color == RED { // 情况1：叔红 → 变色上推',
  '            z.parent.color, u.color = BLACK, BLACK',
  '            z.parent.parent.color = RED; z = z.parent.parent',
  '        } else {                        // 情况2：叔黑 → 旋转变色',
  '            rotateLeft(z.parent.parent)',
  '            z.parent.color, z.parent.left.color = BLACK, RED',
  '        }',
  '    }',
  '    root.color = BLACK // 根必黑',
  '}',
].join('\n');

export const redBlackTreeAlgo = {
  id: 'red-black-tree',
  name: '红黑树（变色与旋转）',
  enName: 'Red-Black Tree',
  category: 'tree',
  tag: '自平衡BST',
  viewType: 'rb-tree',
  analogy: '⚖️ 普通 BST 连续插递增数会歪成一条链表；红黑树给节点涂上红/黑两色并定死规矩“不能连续两红”，一旦撞红就通过【变色】或【左/右旋】瞬间掰直，保证树高永远 O(log n)！',
  steps: [
    '新插入节点一律默认涂红（避免破坏每条路径黑节点数相同的“黑高”）',
    '若父节点也是红（双红冲突）：叔叔为红 → 父叔染黑、祖父染红继续向上检查',
    '若叔叔为黑/空 → 通过左旋或右旋把树压平，再把新局部根染黑、旧父染红',
  ],
  complexity: {
    avg: '查/插/删 均 O(log n)',
    space: 'O(n)',
    note: 'Java TreeMap/HashMap 红黑树桶、Linux epoll/CFS 调度器底层核心自平衡树',
  },
  code: { java: rbJava, python: rbPython, go: rbGo },
  lineMap: {
    rootBlack: { java: 13, python: 11, go: 13 },
    insertRed: { java: 2, python: 2, go: 2 },
    conflict: { java: 3, python: 3, go: 3 },
    rotate: { java: 9, python: 9, go: 9 },
    recolor: { java: 6, python: 6, go: 6 },
    done: { java: 13, python: 11, go: 13 },
  },
  generateFrames() {
    const frames = [];
    const push = (action, badge, desc, step, nodes, edges, conflictIds, activeIds, ruleHint) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '节点数', primaryVal: nodes.length },
        view: {
          type: 'rb-tree',
          nodes,
          edges,
          conflictIds,
          activeIds,
          ruleHint,
        },
      });
    };

    // 1. 插入 10 -> 根染黑
    push(
      'info',
      '插入 10（根染黑）',
      '插入第 1 个节点 10：虽然新节点默认红，但根节点必须染成黑色！',
      'rootBlack',
      [{ id: '10', val: 10, color: 'B', x: 230, y: 42 }],
      [],
      [],
      ['10'],
      '性质①：根节点永远是黑色'
    );

    // 2. 插入 20 (红)
    push(
      'pivot',
      '插入 20（红）',
      '插入 20 > 10 挂到右侧，默认染红；父节点 10 是黑色，完全合法！',
      'insertRed',
      [
        { id: '10', val: 10, color: 'B', x: 230, y: 42 },
        { id: '20', val: 20, color: 'R', x: 320, y: 108 },
      ],
      [{ from: '10', to: '20' }],
      [],
      ['20'],
      '父黑子红：满足全部红黑性质'
    );

    // 3. 插入 30 (红) -> 双红冲突 (20-30)，叔节点空(黑)
    push(
      'swap',
      '插入 30 → 双红冲突！',
      '插入 30 后 20(红) 与 30(红) 连续双红！且叔叔节点为空（视为黑），需左旋修复',
      'conflict',
      [
        { id: '10', val: 10, color: 'B', x: 180, y: 38 },
        { id: '20', val: 20, color: 'R', x: 270, y: 104 },
        { id: '30', val: 30, color: 'R', x: 360, y: 170 },
      ],
      [{ from: '10', to: '20' }, { from: '20', to: '30' }],
      ['20', '30'],
      ['30'],
      '冲突：禁止红节点连红节点（叔=黑 → 触发左旋）'
    );

    // 4. 左旋 + 变色 -> 20(黑) 为根，10(红)、30(红) 为左右娃
    push(
      'sorted',
      '左旋 + 变色修复',
      '以祖父 10 为轴左旋！20 升为黑根，10 降为左红娃，瞬间恢复平衡（树高降回 2）',
      'rotate',
      [
        { id: '20', val: 20, color: 'B', x: 230, y: 42 },
        { id: '10', val: 10, color: 'R', x: 135, y: 112 },
        { id: '30', val: 30, color: 'R', x: 325, y: 112 },
      ],
      [{ from: '20', to: '10' }, { from: '20', to: '30' }],
      [],
      ['20', '10'],
      '左旋完成：树已完全平衡，每条路径黑高均为 1'
    );

    // 5. 插入 15 (红) -> 挂在 10 右侧，双红冲突 (10-15)，叔节点 30 为红！
    push(
      'swap',
      '插入 15 → 叔红冲突',
      '插入 15 挂在 10 右侧，触发 10(红)-15(红) 双红冲突！这次叔叔 30 是红色，无需旋转只需变色',
      'conflict',
      [
        { id: '20', val: 20, color: 'B', x: 230, y: 38 },
        { id: '10', val: 10, color: 'R', x: 135, y: 104 },
        { id: '30', val: 30, color: 'R', x: 325, y: 104 },
        { id: '15', val: 15, color: 'R', x: 185, y: 172 },
      ],
      [{ from: '20', to: '10' }, { from: '20', to: '30' }, { from: '10', to: '15' }],
      ['10', '15'],
      ['15'],
      '情况1（叔节点 30 为红）→ 父叔变黑，祖父染红再转黑'
    );

    // 6. 变色修复：10(黑)、30(黑)、20(根仍黑)
    push(
      'sorted',
      '父叔染黑修复',
      '父(10) 与 叔(30) 双双染黑，祖父 20 染红后因是根节点强制转回黑色，黑高整齐升为 2！',
      'recolor',
      [
        { id: '20', val: 20, color: 'B', x: 230, y: 38 },
        { id: '10', val: 10, color: 'B', x: 135, y: 104 },
        { id: '30', val: 30, color: 'B', x: 325, y: 104 },
        { id: '15', val: 15, color: 'R', x: 185, y: 172 },
      ],
      [{ from: '20', to: '10' }, { from: '20', to: '30' }, { from: '10', to: '15' }],
      [],
      ['10', '30', '20'],
      '变色完成：无旋转，所有根到叶子路径均含 2 个黑节点'
    );

    // 7. 插入 25 (红) -> 挂在 30(黑) 左侧，直接合法完成
    push(
      'done',
      '插入 25 → 平衡完成',
      '插入 25(红) 到 30(黑) 左侧，父黑子红完全合法！5 个节点构造成严格平衡的红黑树',
      'done',
      [
        { id: '20', val: 20, color: 'B', x: 230, y: 38 },
        { id: '10', val: 10, color: 'B', x: 135, y: 104 },
        { id: '30', val: 30, color: 'B', x: 325, y: 104 },
        { id: '15', val: 15, color: 'R', x: 185, y: 172 },
        { id: '25', val: 25, color: 'R', x: 275, y: 172 },
      ],
      [{ from: '20', to: '10' }, { from: '20', to: '30' }, { from: '10', to: '15' }, { from: '30', to: '25' }],
      [],
      ['25'],
      '全部 5 条红黑性质满足：查询稳定 O(log n)'
    );

    return frames;
  },
};

// ============================================================
// 8. B+ 树 (B+ Tree - 多路分裂 + 叶子双向链表范围查询)
// ============================================================
const bpJava = [
  'void insert(int key) {',
  '    LeafNode leaf = findLeaf(root, key); // 1. 从根一路定位到目标叶子',
  '    leaf.insertSorted(key);',
  '    if (leaf.keys.size() > MAX_KEYS) {   // 2. 叶子溢出，一分为二！',
  '        LeafNode right = leaf.split();   // 右半裂出并连入叶子双向链表',
  '        promoteToParent(right.keys.get(0), right); // 中间 Key 上提做索引',
  '    }',
  '}',
  'List<Integer> rangeQuery(int lo, int hi) {',
  '    LeafNode cur = findLeaf(root, lo);   // 3. 定位起点叶子后顺链表横扫！',
  '    while (cur != null && cur.firstKey() <= hi) {',
  '        collectInRange(cur, lo, hi); cur = cur.next; // 不回溯上层！',
  '    }',
  '    return res;',
  '}',
].join('\n');

const bpPython = [
  'def insert(key):',
  '    leaf = find_leaf(root, key)          # 1. 定位目标叶子',
  '    leaf.insert_sorted(key)',
  '    if len(leaf.keys) > MAX_KEYS:        # 2. 溢出分裂，上提索引 Key',
  '        right = leaf.split()             # 保持底部叶子链表串联',
  '        promote_to_parent(right.keys[0], right)',
  'def range_query(lo, hi):',
  '    cur = find_leaf(root, lo)            # 3. 定位起点后顺叶子链表横扫',
  '    while cur and cur.keys[0] <= hi:',
  '        collect_in_range(cur, lo, hi); cur = cur.next',
  '    return res',
].join('\n');

const bpGo = [
  'func (t *BPlusTree) Insert(key int) {',
  '    leaf := t.findLeaf(key)              // 1. 定位目标叶子',
  '    leaf.insertSorted(key)',
  '    if len(leaf.keys) > MAX_KEYS {       // 2. 溢出分裂并上提索引 Key',
  '        right := leaf.split()',
  '        t.promoteToParent(right.keys[0], right)',
  '    }',
  '}',
  'func (t *BPlusTree) RangeQuery(lo, hi int) []int {',
  '    for cur := t.findLeaf(lo); cur != nil && cur.keys[0] <= hi; cur = cur.next {',
  '        collectInRange(cur, lo, hi)      // 3. 顺叶子链表横扫，不回溯！',
  '    }',
  '    return res',
  '}',
].join('\n');

export const bPlusTreeAlgo = {
  id: 'bplus-tree',
  name: 'B+ 树（分裂与范围查询）',
  enName: 'B+ Tree (MySQL Index)',
  category: 'tree',
  tag: 'MySQL索引',
  viewType: 'bplus-tree',
  analogy: '🗄️ 像图书馆的“楼层目录 + 书架”：上层非叶节点只放轻量索引 Key（一页能装上千个路标，树矮到只有 3~4 层，减少磁盘 I/O），所有真实数据行全排在最底层并用双向链表串起来，范围查询顺着书架一路横扫！',
  steps: [
    '每个磁盘页节点可存多个 Key（演示为 3 阶，每节点最多 2 个 Key）',
    '叶子写满溢出时一分为二：中间 Key 复制一份上提进父节点做路标，叶子用双向链表相连',
    '范围查询 WHERE id BETWEEN 15 AND 35：树上一次定位起点，再沿底部叶子链表顺序扫描',
  ],
  complexity: {
    avg: 'O(log_m n)（3~4次磁盘I/O）',
    space: 'O(n)',
    note: 'MySQL InnoDB / PostgreSQL 聚簇索引底层核心；矮胖多路 + 叶子链表专治范围查询',
  },
  code: { java: bpJava, python: bpPython, go: bpGo },
  lineMap: {
    insert: { java: 3, python: 3, go: 3 },
    split: { java: 6, python: 6, go: 6 },
    locate: { java: 10, python: 8, go: 10 },
    scan: { java: 12, python: 10, go: 11 },
  },
  generateFrames() {
    const frames = [];
    const push = (action, badge, desc, step, rootKeys, leaves, phaseText, scanKeys = []) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '树高', primaryVal: rootKeys.length ? 2 : 1 },
        view: {
          type: 'bplus-tree',
          rootKeys,
          leaves,
          phaseText,
          scanKeys,
        },
      });
    };

    push(
      'info',
      '插入 10, 20',
      '3 阶 B+ 树（每节点最多存 2 个 Key）：先写入 10、20，叶子节点刚好装满',
      'insert',
      [],
      [{ keys: [10, 20], active: true, rangeHit: [] }],
      '当前仅 1 层叶子节点（容量 2/2）'
    );

    push(
      'swap',
      '插入 30 → 溢出分裂！',
      '写入 30 后超容量(3>2)！叶子一分为二：[10] ⇄ [20, 30]，中间键 20 复制上提成为索引根',
      'split',
      [20],
      [
        { keys: [10], active: false, rangeHit: [] },
        { keys: [20, 30], active: true, rangeHit: [] },
      ],
      '上层仅存索引路标 [20]；底层叶子保留全部数据并用 ⇄ 链表串联'
    );

    push(
      'pivot',
      '插入 40 → 再次分裂',
      '40 落入右叶 [20, 30, 40] 溢出！分裂为 [20] ⇄ [30, 40]，30 上提进索引根变为 [20 | 30]',
      'split',
      [20, 30],
      [
        { keys: [10], active: false, rangeHit: [] },
        { keys: [20], active: false, rangeHit: [] },
        { keys: [30, 40], active: true, rangeHit: [] },
      ],
      '索引根 [20 | 30] 指引三片叶子，树高依然只有 2 层！'
    );

    push(
      'compare',
      '范围查询 [15..35]',
      '执行 SELECT * WHERE id BETWEEN 15 AND 35：先在索引根 [20 | 30] 快速定位起点叶子 [20]',
      'locate',
      [20, 30],
      [
        { keys: [10], active: false, rangeHit: [] },
        { keys: [20], active: true, rangeHit: [20] },
        { keys: [30, 40], active: false, rangeHit: [] },
      ],
      '步骤1：树上一次寻址定位到起点叶子 [20]',
      [20]
    );

    push(
      'done',
      '顺叶子链表横扫！',
      '直接沿底部叶子链表向右一步扫到 [30, 40]，命中 30 后遇到 40>35 立刻停止！结果：[20, 30]',
      'scan',
      [20, 30],
      [
        { keys: [10], active: false, rangeHit: [] },
        { keys: [20], active: false, rangeHit: [20] },
        { keys: [30, 40], active: true, rangeHit: [30] },
      ],
      '步骤2：全程沿底部叶子链表顺扫，无需回溯上层！命中 [20, 30]',
      [20, 30]
    );

    return frames;
  },
};
