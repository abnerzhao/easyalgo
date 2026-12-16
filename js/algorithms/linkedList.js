// 链表：反转链表 (LC 206)、环形链表 (LC 141)、合并两个有序链表 (LC 21)

// ============================================================
// 1. LC 206. 反转链表 (Reverse Linked List)
// ============================================================
const revJava = [
  'ListNode reverseList(ListNode head) {',
  '    ListNode prev = null, curr = head;',
  '    while (curr != null) {',
  '        ListNode next = curr.next; // 1. 先记住下一节车厢，防止断链',
  '        curr.next = prev;          // 2. 掉转挂钩，指向前一个节点',
  '        prev = curr;               // 3. prev、curr 整体右移一步',
  '        curr = next;',
  '    }',
  '    return prev;',
  '}',
].join('\n');

const revPython = [
  'def reverse_list(head):',
  '    prev, curr = None, head',
  '    while curr:',
  '        nxt = curr.next   # 1. 先记住下一节车厢',
  '        curr.next = prev  # 2. 掉转指针指向前一个节点',
  '        prev, curr = curr, nxt  # 3. 整体右移一步',
  '    return prev',
].join('\n');

const revGo = [
  'func reverseList(head *ListNode) *ListNode {',
  '    var prev *ListNode',
  '    curr := head',
  '    for curr != nil {',
  '        next := curr.Next // 1. 先记住下一节车厢',
  '        curr.Next = prev  // 2. 掉转指针指向前驱',
  '        prev, curr = curr, next',
  '    }',
  '    return prev',
  '}',
].join('\n');

export const reverseListAlgo = {
  id: 'reverse-list',
  name: '反转链表',
  enName: 'Reverse Linked List',
  category: 'linked-list',
  tag: 'LC 206',
  viewType: 'linked-list',
  analogy: '🚂 像一列 5 节车厢的火车原地调头：每次先拉住下一节车厢（存 next），把当前车厢的挂钩反向挂到前一节（prev），再把两个手指整体往右挪一节！',
  steps: [
    '初始化 prev = null，curr 指向头节点 head',
    '循环内先用 next = curr.next 备份后续链表，再把 curr.next 反转指向 prev',
    'prev 和 curr 各自向前走一步，直到 curr 为空，prev 就是新头节点',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(1)',
    note: '链表题出现频率第一名（LC 206），面试手撕必会模板',
  },
  code: { java: revJava, python: revPython, go: revGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    reverse: { java: 5, python: 5, go: 6 },
    advance: { java: 6, python: 6, go: 7 },
    done: { java: 9, python: 7, go: 9 },
  },
  generateFrames() {
    const vals = [1, 2, 3, 4, 5];
    // edgeDirs[i] 表示节点 i 与 i+1 之间的箭头方向：'right' | 'left' | 'none'
    const edgeDirs = ['right', 'right', 'right', 'right'];
    const frames = [];
    let prev = -1;
    let curr = 0;

    const snap = (action, badge, desc, step, nextIdx = -1, reversedCount = 0) => {
      const ptrs = {};
      if (prev >= 0) ptrs[prev] = 'prev';
      if (curr >= 0 && curr < vals.length) ptrs[curr] = ptrs[curr] ? `${ptrs[curr]}/curr` : 'curr';
      if (nextIdx >= 0 && nextIdx < vals.length) ptrs[nextIdx] = 'next';
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已反转节点', primaryVal: reversedCount },
        view: {
          type: 'linked-list',
          mode: 'single',
          nodes: [...vals],
          edgeDirs: [...edgeDirs],
          pointers: ptrs,
          activeIdx: curr,
          doneIndices: Array.from({ length: reversedCount }, (_, i) => i),
          resultOrder: reversedCount === vals.length ? [...vals].reverse() : null,
        },
      });
    };

    snap('info', '初始化', '初始链表 1 → 2 → 3 → 4 → 5，prev = null，curr 指向头节点 1', 'init', -1, 0);

    for (let i = 0; i < vals.length; i++) {
      const next = i + 1 < vals.length ? i + 1 : -1;
      if (i > 0) edgeDirs[i - 1] = 'left';
      if (i < vals.length - 1) edgeDirs[i] = 'none'; // 断开原后继箭头，准备反转
      snap(
        'swap',
        `反转节点 ${vals[i]}`,
        `备份 next=${next >= 0 ? vals[next] : 'null'}，将节点 ${vals[i]}.next 反向指向 ${prev >= 0 ? vals[prev] : 'null'}`,
        'reverse',
        next,
        i + 1
      );

      prev = i;
      curr = next;
      if (curr >= 0) {
        snap(
          'pivot',
          '指针右移',
          `prev 移到 ${vals[prev]}，curr 移到 ${vals[curr]}，继续处理下一节点`,
          'advance',
          -1,
          i + 1
        );
      }
    }

    snap('done', '反转完成', 'curr 到达 null，反转结束！新链表为 5 → 4 → 3 → 2 → 1（新头节点 prev = 5）', 'done', -1, vals.length);
    return frames;
  },
};

// ============================================================
// 2. LC 141. 环形链表 (Linked List Cycle - 快慢指针)
// ============================================================
const cycJava = [
  'boolean hasCycle(ListNode head) {',
  '    ListNode slow = head, fast = head;',
  '    while (fast != null && fast.next != null) {',
  '        slow = slow.next;      // 慢指针每次走 1 步',
  '        fast = fast.next.next; // 快指针每次走 2 步',
  '        if (slow == fast) return true; // 环形跑道套圈相遇！',
  '    }',
  '    return false;',
  '}',
].join('\n');

const cycPython = [
  'def has_cycle(head):',
  '    slow = fast = head',
  '    while fast and fast.next:',
  '        slow = slow.next       # 慢指针走 1 步',
  '        fast = fast.next.next  # 快指针走 2 步',
  '        if slow == fast: return True  # 套圈相遇！',
  '    return False',
].join('\n');

const cycGo = [
  'func hasCycle(head *ListNode) bool {',
  '    slow, fast := head, head',
  '    for fast != nil && fast.Next != nil {',
  '        slow = slow.Next      // 慢指针走 1 步',
  '        fast = fast.Next.Next // 快指针走 2 步',
  '        if slow == fast { return true }',
  '    }',
  '    return false',
  '}',
].join('\n');

export const linkedListCycleAlgo = {
  id: 'linked-list-cycle',
  name: '环形链表（快慢指针）',
  enName: 'Linked List Cycle',
  category: 'linked-list',
  tag: 'LC 141',
  viewType: 'linked-list',
  analogy: '🏃 像在操场环形跑道跑步：兔子（fast）每次跑 2 格，乌龟（slow）每次走 1 格；如果跑道有环，兔子迟早会从背后套圈追上乌龟！',
  steps: [
    'slow 和 fast 两个指针同时从头节点出发',
    '每轮 slow 前进 1 步，fast 前进 2 步',
    '若 fast 走到 null 说明无环；若 slow == fast 说明在环内相遇，必有环！',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(1)',
    note: 'Floyd 龟兔赛跑算法（LC 141）；O(1) 额外空间，无需 HashSet',
  },
  code: { java: cycJava, python: cycPython, go: cycGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    move: { java: 5, python: 5, go: 5 },
    meet: { java: 6, python: 6, go: 6 },
  },
  generateFrames() {
    const vals = [3, 2, 0, -4];
    const nextMap = [1, 2, 3, 1]; // 尾节点 -4 指向下标 1（节点 2）
    let slow = 0;
    let fast = 0;
    let steps = 0;
    const frames = [];

    const snap = (action, badge, desc, step, met = false) => {
      const ptrs = {};
      if (slow === fast) {
        ptrs[slow] = met ? '相遇!' : 'slow/fast';
      } else {
        ptrs[slow] = 'slow';
        ptrs[fast] = 'fast';
      }
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '追及步数', primaryVal: steps },
        view: {
          type: 'linked-list',
          mode: 'cycle',
          nodes: [...vals],
          cycleTo: 1,
          pointers: ptrs,
          activeIdx: met ? slow : -1,
          doneIndices: met ? [slow] : [],
          hasCycle: met,
        },
      });
    };

    snap('info', '同起点出发', '链表 3 → 2 → 0 → -4（尾节点连回 2 形成环），slow 与 fast 从头节点 3 出发', 'init', false);

    while (steps < 10) {
      slow = nextMap[slow];
      fast = nextMap[nextMap[fast]];
      steps++;
      if (slow === fast) {
        snap('done', '套圈相遇！', `第 ${steps} 步：slow 与 fast 同时落在节点 ${vals[slow]}，证明链表存在环，返回 true！`, 'meet', true);
        break;
      } else {
        snap('compare', `第 ${steps} 步追及`, `slow(+1) 到节点 ${vals[slow]}，fast(+2) 到节点 ${vals[fast]}，尚未相遇`, 'move', false);
      }
    }

    return frames;
  },
};

// ============================================================
// 3. LC 21. 合并两个有序链表 (Merge Two Sorted Lists)
// ============================================================
const mgJava = [
  'ListNode mergeTwoLists(ListNode l1, ListNode l2) {',
  '    ListNode dummy = new ListNode(0), tail = dummy;',
  '    while (l1 != null && l2 != null) {',
  '        if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }',
  '        else                  { tail.next = l2; l2 = l2.next; }',
  '        tail = tail.next;',
  '    }',
  '    tail.next = (l1 != null) ? l1 : l2; // 接上剩余尾巴',
  '    return dummy.next;',
  '}',
].join('\n');

const mgPython = [
  'def merge_two_lists(l1, l2):',
  '    dummy = tail = ListNode(0)',
  '    while l1 and l2:',
  '        if l1.val <= l2.val: tail.next, l1 = l1, l1.next',
  '        else:                tail.next, l2 = l2, l2.next',
  '        tail = tail.next',
  '    tail.next = l1 or l2  # 接上剩余尾巴',
  '    return dummy.next',
].join('\n');

const mgGo = [
  'func mergeTwoLists(l1, l2 *ListNode) *ListNode {',
  '    dummy := &ListNode{}; tail := dummy',
  '    for l1 != nil && l2 != nil {',
  '        if l1.Val <= l2.Val { tail.Next, l1 = l1, l1.Next }',
  '        else                { tail.Next, l2 = l2, l2.Next }',
  '        tail = tail.Next',
  '    }',
  '    if l1 != nil { tail.Next = l1 } else { tail.Next = l2 }',
  '    return dummy.Next',
  '}',
].join('\n');

export const mergeTwoListsAlgo = {
  id: 'merge-two-lists',
  name: '合并两个有序链表',
  enName: 'Merge Two Lists',
  category: 'linked-list',
  tag: 'LC 21',
  viewType: 'linked-list',
  analogy: '🤐 像拉拉链一样：放一个虚拟头节点 dummy 当拉链头，每次比一下 l1 和 l2 谁小，就把谁串到尾巴后面，最后把剩下的那一截整条接上！',
  steps: [
    '创建哨兵节点 dummy 和尾指针 tail，避免处理结果头节点为空的特判',
    '比较 l1 与 l2 当前值，较小者挂到 tail.next，对应指针右移',
    '任一链表走完后，直接把另一条剩余链表整体接到 tail.next，返回 dummy.next',
  ],
  complexity: {
    avg: 'O(m + n)',
    space: 'O(1)',
    note: '哨兵节点（Dummy Node）最经典的入门实战题（LC 21）',
  },
  code: { java: mgJava, python: mgPython, go: mgGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    take1: { java: 4, python: 4, go: 4 },
    take2: { java: 5, python: 5, go: 5 },
    rest: { java: 8, python: 7, go: 8 },
    done: { java: 9, python: 8, go: 9 },
  },
  generateFrames() {
    const l1 = [1, 2, 4];
    const l2 = [1, 3, 4];
    let p1 = 0;
    let p2 = 0;
    const merged = [];
    const frames = [];

    const snap = (action, badge, desc, step) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已合并节点', primaryVal: merged.length },
        view: {
          type: 'linked-list',
          mode: 'merge',
          list1: [...l1],
          list2: [...l2],
          p1,
          p2,
          merged: [...merged],
        },
      });
    };

    snap('info', '初始化', '两条有序链表 L1=[1,2,4]、L2=[1,3,4]，准备通过 dummy 节点逐个串接', 'init');

    while (p1 < l1.length && p2 < l2.length) {
      if (l1[p1] <= l2[p2]) {
        const val = l1[p1];
        merged.push(val);
        p1++;
        snap('pivot', '取 L1 节点', `L1(${val}) ≤ L2(${l2[p2]})，将 ${val} 接到结果链表末尾，L1 后移`, 'take1');
      } else {
        const val = l2[p2];
        merged.push(val);
        p2++;
        snap('compare', '取 L2 节点', `L2(${val}) < L1(${l1[p1]})，将 ${val} 接到结果链表末尾，L2 后移`, 'take2');
      }
    }

    while (p1 < l1.length) {
      merged.push(l1[p1++]);
      snap('sorted', '接上 L1 余段', 'L2 已遍历完，直接接上 L1 剩余节点', 'rest');
    }
    while (p2 < l2.length) {
      merged.push(l2[p2++]);
      snap('sorted', '接上 L2 余段', 'L1 已遍历完，直接接上 L2 剩余节点', 'rest');
    }

    snap('done', '合并完成', `合并完成！结果链表：${merged.join(' → ')}`, 'done');
    return frames;
  },
};

// ============================================================
// 4. LC 146. LRU 缓存 (HashMap + 双向链表)
// ============================================================
const lruJava = [
  'class LRUCache {',
  '    Map<Integer, Node> map = new HashMap<>(); // O(1) 定位节点',
  '    DoublyList list = new DoublyList();       // 头最新，尾最旧',
  '    int get(int key) {',
  '        if (!map.containsKey(key)) return -1;',
  '        Node node = map.get(key);',
  '        list.moveToHead(node); // 刚用过，立刻提到最前面！',
  '        return node.val;',
  '    }',
  '    void put(int key, int val) {',
  '        if (map.size() == cap) map.remove(list.removeTail().key); // 满容淘汰队尾',
  '        Node node = new Node(key, val);',
  '        list.addToHead(node); map.put(key, node);',
  '    }',
  '}',
].join('\n');

const lruPython = [
  'class LRUCache:',
  '    # HashMap(O(1)定位) + 双向链表(O(1)移头/删尾)',
  '    def get(self, key):',
  '        if key not in self.map: return -1',
  '        self.move_to_head(self.map[key])  # 提到链表头（最新）',
  '        return self.map[key].val',
  '    def put(self, key, val):',
  '        if len(self.map) == self.cap:',
  '            old = self.remove_tail(); del self.map[old.key]  # 淘汰最旧',
  '        node = Node(key, val); self.add_to_head(node); self.map[key] = node',
].join('\n');

const lruGo = [
  'func (c *LRUCache) Get(key int) int {',
  '    node, ok := c.mp[key]',
  '    if !ok { return -1 }',
  '    c.moveToHead(node) // 刚访问，提到表头',
  '    return node.Val',
  '}',
  'func (c *LRUCache) Put(key, val int) {',
  '    if len(c.mp) == c.cap {',
  '        tail := c.removeTail(); delete(c.mp, tail.Key) // 满容淘汰表尾',
  '    }',
  '    node := &Node{Key: key, Val: val}; c.addToHead(node); c.mp[key] = node',
  '}',
].join('\n');

export const lruCacheAlgo = {
  id: 'lru-cache',
  name: 'LRU 缓存淘汰',
  enName: 'LRU Cache',
  category: 'linked-list',
  tag: 'LC 146',
  viewType: 'lru',
  analogy: '📚 像书桌上的小书架（只能放 2 本书）：每次拿书看或买新书，都插到书架最左边（最新）；书架满了再买新书时，就把最右边吃灰最久的那本扔掉！',
  steps: [
    '用 HashMap<key, Node> 实现 O(1) 秒找任意缓存节点',
    '用双向链表维护访问顺序：表头是最热(MRU)，表尾是最久未用(LRU)',
    'get/put 命中时把节点 O(1) 移到表头；容量满时 O(1) 淘汰表尾节点',
  ],
  complexity: {
    avg: 'get/put 均 O(1)',
    space: 'O(capacity)',
    note: '大厂后端面试高频榜首（LC 146）：HashMap + 双向链表黄金组合',
  },
  code: { java: lruJava, python: lruPython, go: lruGo },
  lineMap: {
    init: { java: 2, python: 2, go: 1 },
    put: { java: 13, python: 10, go: 11 },
    getHit: { java: 7, python: 5, go: 4 },
    evict: { java: 11, python: 9, go: 9 },
    getMiss: { java: 5, python: 4, go: 3 },
  },
  generateFrames() {
    const cap = 2;
    let list = []; // [{ key, val }]，index 0 为表头 MRU，末尾为表尾 LRU
    const frames = [];

    const snap = (action, badge, desc, step, activeKey = null, evictedKey = null) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '缓存占用', primaryVal: `${list.length}/${cap}` },
        view: {
          type: 'lru',
          cap,
          list: list.map((x) => ({ ...x })),
          activeKey,
          evictedKey,
        },
      });
    };

    snap('info', '初始化 cap=2', '创建容量为 2 的 LRU 缓存（HashMap + 双向链表）', 'init');

    list.unshift({ key: 1, val: 'A' });
    snap('pivot', 'put(1, A)', '写入 (1:A)，插到链表头（MRU），HashMap 记录 1 → 节点 A', 'put', 1);

    list.unshift({ key: 2, val: 'B' });
    snap('pivot', 'put(2, B)', '写入 (2:B)，插到链表头（当前顺序：2 ⇄ 1，节点 1 成为最旧 LRU）', 'put', 2);

    // get(1) -> 提到表头
    const idx1 = list.findIndex((x) => x.key === 1);
    const [node1] = list.splice(idx1, 1);
    list.unshift(node1);
    snap('sorted', 'get(1) → A', 'HashMap O(1) 命中 1！把节点 1 提到表头（顺序变为：1 ⇄ 2，2 变最旧）', 'getHit', 1);

    // put(3, C) -> 满容淘汰 2
    const evicted = list.pop();
    snap('swap', `满容淘汰 ${evicted.key}`, `缓存已满(2/2)，O(1) 淘汰链表尾最久未使用的节点 (${evicted.key}:${evicted.val})`, 'evict', null, evicted.key);

    list.unshift({ key: 3, val: 'C' });
    snap('pivot', 'put(3, C)', '写入新节点 (3:C) 到表头（当前缓存：3 ⇄ 1）', 'put', 3);

    snap('done', 'get(2) → -1', '查询 get(2)：节点 2 已被淘汰，返回 -1！全部操作严格 O(1)', 'getMiss', null);
    return frames;
  },
};

// ============================================================
// 5. 跳表 (Skip List - 多层索引查找，Redis ZSet 底层)
// ============================================================
const slJava = [
  'Node search(int target) {',
  '    Node cur = head; // 从最高层 L2 快捷索引出发',
  '    for (int lv = MAX_LEVEL; lv >= 0; lv--) {',
  '        // 当前层右邻居 ≤ target 就大跨步往右跳！',
  '        while (cur.next[lv] != null && cur.next[lv].val < target) {',
  '            cur = cur.next[lv];',
  '        }',
  '        // 右边太大或到头了，下沉一层继续找',
  '    }',
  '    cur = cur.next[0];',
  '    return (cur != null && cur.val == target) ? cur : null;',
  '}',
].join('\n');

const slPython = [
  'def search(target):',
  '    cur = head  # 从最高层 L2 快捷索引出发',
  '    for lv in range(MAX_LEVEL, -1, -1):',
  '        # 右邻居小于目标就大跨步向右跳',
  '        while cur.next[lv] and cur.next[lv].val < target:',
  '            cur = cur.next[lv]',
  '    cur = cur.next[0]',
  '    return cur if cur and cur.val == target else None',
].join('\n');

const slGo = [
  'func (sl *SkipList) Search(target int) *Node {',
  '    cur := sl.head // 从最高层 L2 快捷索引出发',
  '    for lv := maxLevel; lv >= 0; lv-- {',
  '        for cur.next[lv] != nil && cur.next[lv].val < target {',
  '            cur = cur.next[lv] // 大跨步向右跳',
  '        }',
  '    }',
  '    cur = cur.next[0]',
  '    if cur != nil && cur.val == target { return cur }',
  '    return nil',
  '}',
].join('\n');

export const skipListAlgo = {
  id: 'skip-list',
  name: '跳表（SkipList）',
  enName: 'Skip List (Redis ZSet)',
  category: 'linked-list',
  tag: 'Redis ZSet',
  viewType: 'skip-list',
  analogy: '🚄 像坐高铁+地铁+公交：最底层 L0 是站站停的普通有序链表，上面搭了 L1 快线和 L2 高铁站！查目标时先坐高层高铁大跨步跃进，快到了再逐层下车换乘精准命中！',
  steps: [
    '给有序链表随机向上抽出多层稀疏索引（每层约缩减一半节点）',
    '查找时从最高层出发：只要右侧节点值 < target 就一直大跨步右跳',
    '一旦右侧节点 ≥ target 或为空，就下沉一层，直到 L0 精准命中目标（期望 O(log n)）',
  ],
  complexity: {
    avg: '查/插/删 均 O(log n)',
    space: 'O(n)',
    note: 'Redis 有序集合 ZSet 底层核心！比红黑树代码更短、范围查询和并发锁粒度更友好',
  },
  code: { java: slJava, python: slPython, go: slGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    jump: { java: 6, python: 6, go: 5 },
    drop: { java: 8, python: 3, go: 3 },
    found: { java: 11, python: 8, go: 9 },
  },
  generateFrames() {
    const values = [3, 6, 7, 9, 12, 19, 21, 25];
    const levels = [
      { name: 'L2 顶层', nodes: [3, 19] },
      { name: 'L1 索引', nodes: [3, 7, 19, 25] },
      { name: 'L0 底层', nodes: [3, 6, 7, 9, 12, 19, 21, 25] },
    ];
    const target = 21;
    const frames = [];
    const visited = [];

    const push = (action, badge, desc, step, cur, found = false) => {
      if (cur) visited.push(cur);
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '跳跃步数', primaryVal: Math.max(0, visited.length - 1) },
        view: {
          type: 'skip-list',
          values,
          levels,
          cur,
          visited: visited.map((p) => [...p]),
          target,
          found,
        },
      });
    };

    push('info', '从顶层 L2 出发', `查找目标 target = ${target}：从最高层 L2 起点 3 出发（对比普通链表需扫 7 步）`, 'init', [0, 3]);
    push('pivot', 'L2 大跨步右跳', 'L2 右邻居 19 < 21，直接从 3 一跃跳到 19（瞬间跳过 6, 7, 9, 12！）', 'jump', [0, 19]);
    push('compare', 'L2 到头 → 下沉 L1', 'L2 在 19 之后为空，无法继续右跳，下沉一层到 L1 的节点 19', 'drop', [1, 19]);
    push('compare', 'L1 右侧过大 → 下沉 L0', 'L1 中 19 的右邻居是 25 > 21，跳过头了！再下沉一层到 L0 的节点 19', 'drop', [2, 19]);
    push('done', '命中目标 21！', 'L0 从 19 右走一步直接命中 21！总共仅 4 步到达（普通链表需走 7 步）', 'found', [2, 21], true);

    return frames;
  },
};
