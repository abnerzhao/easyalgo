// 哈希表：两数之和 (LC 1)、字母异位词分组 (LC 49)、最长连续序列 (LC 128)

// ============================================================
// 1. LC 1. 两数之和 (Two Sum)
// ============================================================
const twoJava = [
  'int[] twoSum(int[] nums, int target) {',
  '    Map<Integer, Integer> map = new HashMap<>(); // 值 -> 下标',
  '    for (int i = 0; i < nums.length; i++) {',
  '        int need = target - nums[i]; // 需要的另一半补数',
  '        if (map.containsKey(need)) {',
  '            return new int[]{map.get(need), i}; // O(1) 命中！',
  '        }',
  '        map.put(nums[i], i); // 没见过，记入小本本',
  '    }',
  '    return new int[]{};',
  '}',
].join('\n');

const twoPython = [
  'def two_sum(nums, target):',
  '    seen = {}  # 值 -> 下标',
  '    for i, num in enumerate(nums):',
  '        need = target - num  # 需要的另一半补数',
  '        if need in seen:',
  '            return [seen[need], i]  # O(1) 命中！',
  '        seen[num] = i  # 没见过，记入哈希表',
].join('\n');

const twoGo = [
  'func twoSum(nums []int, target int) []int {',
  '    seen := make(map[int]int) // 值 -> 下标',
  '    for i, num := range nums {',
  '        need := target - num',
  '        if j, ok := seen[need]; ok {',
  '            return []int{j, i} // O(1) 命中！',
  '        }',
  '        seen[num] = i',
  '    }',
  '    return nil',
  '}',
].join('\n');

export const twoSumAlgo = {
  id: 'two-sum',
  name: '两数之和',
  enName: 'Two Sum',
  category: 'hash',
  tag: 'LC 1',
  viewType: 'hash-map',
  analogy: '📓 像相亲登记本：每来一个数 x，先翻本子问一句“之前来过 target - x 吗？”——来过立刻牵手成功，没来过就把自己登记进本子！',
  steps: [
    '创建 HashMap 记录“已经遍历过的数字 → 对应下标”',
    '遍历到 nums[i] 时算出补数 need = target - nums[i]，O(1) 查表',
    '命中则直接返回两数下标；未命中就把 (nums[i], i) 存入 HashMap',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(n)',
    note: 'LeetCode 第一题！经典的“哈希表空间换时间”启蒙题',
  },
  code: { java: twoJava, python: twoPython, go: twoGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    check: { java: 4, python: 4, go: 4 },
    put: { java: 8, python: 7, go: 8 },
    found: { java: 6, python: 6, go: 6 },
  },
  generateFrames() {
    const nums = [2, 11, 7, 15];
    const target = 9;
    const map = {};
    const frames = [];

    const snap = (action, badge, desc, step, curIdx, hitKey = null, foundPair = null) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '哈希表项数', primaryVal: Object.keys(map).length },
        view: {
          type: 'hash-map',
          mode: 'kv',
          input: [...nums],
          curIdx,
          foundPair,
          title: `HashMap（值 → 下标）｜ target = ${target}`,
          entries: Object.entries(map).map(([k, v]) => ({ key: k, val: `idx ${v}`, hit: k === String(hitKey) })),
        },
      });
    };

    snap('info', '初始化', `在 [2, 11, 7, 15] 中找两数之和 = ${target}，初始化空 HashMap`, 'init', -1);

    for (let i = 0; i < nums.length; i++) {
      const need = target - nums[i];
      snap('compare', `查补数 ${need}`, `当前 nums[${i}]=${nums[i]}，去 HashMap 查补数 ${target} - ${nums[i]} = ${need}`, 'check', i);
      if (Object.prototype.hasOwnProperty.call(map, need)) {
        const pair = [map[need], i];
        snap('done', 'O(1) 命中！', `在 HashMap 中秒查到 ${need}（下标 ${map[need]}）！返回 [${pair[0]}, ${pair[1]}]`, 'found', i, need, pair);
        break;
      }
      map[nums[i]] = i;
      snap('pivot', `存入 (${nums[i]}→${i})`, `表里还没有 ${need}，把当前 (${nums[i]} → 下标 ${i}) 存入 HashMap`, 'put', i, nums[i]);
    }

    return frames;
  },
};

// ============================================================
// 2. LC 49. 字母异位词分组 (Group Anagrams)
// ============================================================
const grpJava = [
  'List<List<String>> groupAnagrams(String[] strs) {',
  '    Map<String, List<String>> map = new HashMap<>();',
  '    for (String s : strs) {',
  '        char[] arr = s.toCharArray();',
  '        Arrays.sort(arr);',
  '        String key = new String(arr); // 排序后的字符作为统一“身份证”',
  '        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);',
  '    }',
  '    return new ArrayList<>(map.values());',
  '}',
].join('\n');

const grpPython = [
  'def group_anagrams(strs):',
  '    groups = defaultdict(list)',
  '    for s in strs:',
  '        key = "".join(sorted(s))  # 排序后的字符作为统一 Key',
  '        groups[key].append(s)',
  '    return list(groups.values())',
].join('\n');

const grpGo = [
  'func groupAnagrams(strs []string) [][]string {',
  '    groups := map[string][]string{}',
  '    for _, s := range strs {',
  '        key := sortString(s) // 排序后的字符作为统一 Key',
  '        groups[key] = append(groups[key], s)',
  '    }',
  '    // 收集所有桶返回',
  '    return values(groups)',
  '}',
].join('\n');

export const groupAnagramsAlgo = {
  id: 'group-anagrams',
  name: '字母异位词分组',
  enName: 'Group Anagrams',
  category: 'hash',
  tag: 'LC 49',
  viewType: 'hash-map',
  analogy: '🏷️ "eat"、"tea"、"ate" 字母一样只是打乱了顺序：把每个单词按字母排个序都变成 "aet" 当作统一标签，贴同一标签的自动归进同一个桶！',
  steps: [
    '遍历每个单词，把它的字母按字典序排序生成标准 key',
    '互为异位词的单词排序后一定得到完全相同的 key',
    '按 key 放进 HashMap 对应的列表桶中，最后输出所有桶',
  ],
  complexity: {
    avg: 'O(n · k log k)',
    space: 'O(n · k)',
    note: 'LeetCode 49 哈希分组经典题（k 为单词最大长度；计数编码可降至 O(n·k)）',
  },
  code: { java: grpJava, python: grpPython, go: grpGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    group: { java: 7, python: 5, go: 5 },
    done: { java: 9, python: 6, go: 8 },
  },
  generateFrames() {
    const strs = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];
    const map = {};
    const frames = [];

    const snap = (action, badge, desc, step, curIdx, activeKey = null) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '分组数量', primaryVal: Object.keys(map).length },
        view: {
          type: 'hash-map',
          mode: 'buckets',
          input: [...strs],
          curIdx,
          title: 'HashMap（排序 Key → 异位词分组）',
          entries: Object.entries(map).map(([k, list]) => ({
            key: `"${k}"`,
            val: `[${list.join(', ')}]`,
            hit: k === activeKey,
          })),
        },
      });
    };

    snap('info', '初始化', '输入 6 个单词，准备把字母组成相同的单词归入同一个哈希桶', 'init', -1);

    for (let i = 0; i < strs.length; i++) {
      const w = strs[i];
      const key = w.split('').sort().join('');
      if (!map[key]) map[key] = [];
      map[key].push(w);
      snap('sorted', `归入 "${key}"`, `"${w}" 排序后得到 Key = "${key}"，放入 "${key}" 号桶`, 'group', i, key);
    }

    snap('done', '分组完成', `全部归类完成！共分为 ${Object.keys(map).length} 组异位词`, 'done', strs.length);
    return frames;
  },
};

// ============================================================
// 3. LC 128. 最长连续序列 (Longest Consecutive Sequence)
// ============================================================
const lcJava = [
  'int longestConsecutive(int[] nums) {',
  '    Set<Integer> set = new HashSet<>();',
  '    for (int x : nums) set.add(x); // 全部存入 HashSet 实现 O(1) 查询',
  '    int best = 0;',
  '    for (int x : set) {',
  '        if (set.contains(x - 1)) continue; // 只从连续段的真正起点开始数！',
  '        int cur = x, len = 1;',
  '        while (set.contains(cur + 1)) { cur++; len++; }',
  '        best = Math.max(best, len);',
  '    }',
  '    return best;',
  '}',
].join('\n');

const lcPython = [
  'def longest_consecutive(nums):',
  '    s, best = set(nums), 0',
  '    for x in s:',
  '        if x - 1 in s: continue  # 不是起点直接跳过！',
  '        cur, length = x, 1',
  '        while cur + 1 in s: cur += 1; length += 1',
  '        best = max(best, length)',
  '    return best',
].join('\n');

const lcGo = [
  'func longestConsecutive(nums []int) int {',
  '    set := map[int]bool{}',
  '    for _, x := range nums { set[x] = true }',
  '    best := 0',
  '    for x := range set {',
  '        if set[x-1] { continue } // 只从连续段起点开始数！',
  '        cur, length := x, 1',
  '        for set[cur+1] { cur++; length++ }',
  '        if length > best { best = length }',
  '    }',
  '    return best',
  '}',
].join('\n');

export const longestConsecutiveAlgo = {
  id: 'longest-consecutive',
  name: '最长连续序列',
  enName: 'Longest Consecutive',
  category: 'hash',
  tag: 'LC 128',
  viewType: 'hash-map',
  analogy: '⛓️ 不排序怎么 O(n) 找最长顺子？全塞进 HashSet，只挑“前面没兄弟（x-1 不存在）”的数字当龙头往右猛数，非龙头一律跳过，每个数字最多被数 1 次！',
  steps: [
    '把所有数字存入 HashSet，去重且支持 O(1) 判断任意数是否存在',
    '遍历每个数 x：如果 x - 1 在集合里，说明 x 不是龙头起点，直接跳过',
    '若是龙头起点，就不断查 x+1, x+2... 累计长度，更新全局最长值',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(n)',
    note: 'LeetCode 128 面试神题！关键在于用 !contains(x-1) 避免重复计数，守住 O(n)',
  },
  code: { java: lcJava, python: lcPython, go: lcGo },
  lineMap: {
    init: { java: 3, python: 2, go: 3 },
    skip: { java: 6, python: 4, go: 6 },
    count: { java: 8, python: 6, go: 8 },
    done: { java: 11, python: 8, go: 11 },
  },
  generateFrames() {
    const nums = [100, 4, 200, 1, 3, 2];
    const set = new Set(nums);
    let best = 0;
    const frames = [];

    const snap = (action, badge, desc, step, curIdx, activeSet = new Set()) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '最长连续', primaryVal: best },
        view: {
          type: 'hash-map',
          mode: 'set',
          input: [...nums],
          curIdx,
          title: `HashSet = { ${nums.join(', ')} }`,
          entries: nums.map((n) => ({
            key: String(n),
            val: activeSet.has(n) ? '当前顺子' : '在集合中',
            hit: activeSet.has(n),
          })),
        },
      });
    };

    snap('info', '建 HashSet', '将 [100, 4, 200, 1, 3, 2] 全部放入 HashSet，支持 O(1) 查询', 'init', -1);

    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      if (set.has(x - 1)) {
        snap('compare', `跳过非起点 ${x}`, `${x - 1} 在集合中，说明 ${x} 不是连续段起点，直接跳过！`, 'skip', i);
        continue;
      }
      const seq = [x];
      let cur = x;
      while (set.has(cur + 1)) {
        cur++;
        seq.push(cur);
      }
      if (seq.length > best) best = seq.length;
      snap(
        seq.length > 1 ? 'sorted' : 'pivot',
        `从起点 ${x} 延伸`,
        `${x - 1} 不存在，${x} 是龙头！往右连续找到 [${seq.join(' → ')}]，长度 = ${seq.length}`,
        'count',
        i,
        new Set(seq)
      );
    }

    snap('done', '查找完成', `最长连续序列为 [1, 2, 3, 4]，长度 = ${best}！`, 'done', -1, new Set([1, 2, 3, 4]));
    return frames;
  },
};

// ============================================================
// 4. 哈希冲突处理（链地址法 Separate Chaining）
// ============================================================
const hcJava = [
  'void put(int key) {',
  '    int idx = key % capacity; // 1. 通过哈希函数计算槽位下标',
  '    List<Integer> bucket = table[idx];',
  '    if (!bucket.contains(key)) {',
  '        bucket.add(key);      // 2. 冲突时直接挂到该槽位链表末尾',
  '    }',
  '}',
].join('\n');

const hcPython = [
  'def put(key):',
  '    idx = key % capacity      # 1. 计算哈希槽位下标',
  '    bucket = table[idx]',
  '    if key not in bucket:',
  '        bucket.append(key)    # 2. 冲突时挂到该槽位链表末尾',
].join('\n');

const hcGo = [
  'func put(key int) {',
  '    idx := key % capacity     // 1. 计算哈希槽位下标',
  '    for _, v := range table[idx] {',
  '        if v == key { return }',
  '    }',
  '    table[idx] = append(table[idx], key) // 2. 冲突时追加到链表',
  '}',
].join('\n');

export const hashCollisionAlgo = {
  id: 'hash-collision',
  name: '哈希冲突（链地址法）',
  enName: 'Hash Collision Chaining',
  category: 'hash',
  tag: '底层原理',
  viewType: 'hash-map',
  analogy: '📮 像只有 5 个信箱的公寓：不同门牌号对 5 取余可能撞进同一个信箱（如 12、7、22 都余 2），这时在信箱里挂一条链表把它们串起来！',
  steps: [
    '开辟容量为 5 的哈希桶数组，用 hash(key) = key % 5 计算桶下标',
    '若目标桶为空，直接放入；若已有其他键，发生“哈希冲突”',
    '链地址法：把冲突元素追加到该桶对应的链表上（Java8 过长还会转红黑树）',
  ],
  complexity: {
    avg: '均摊 O(1)',
    space: 'O(n)',
    note: 'Java HashMap 底层核心原理；负载因子过高（>0.75）时会触发 2 倍扩容再哈希',
  },
  code: { java: hcJava, python: hcPython, go: hcGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    insert: { java: 5, python: 5, go: 6 },
    done: { java: 7, python: 5, go: 7 },
  },
  generateFrames() {
    const keys = [12, 7, 15, 22, 10];
    const cap = 5;
    const buckets = Array.from({ length: cap }, () => []);
    let collisions = 0;
    const frames = [];

    const snap = (action, badge, desc, step, curIdx, activeBucket = -1) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '冲突次数', primaryVal: collisions },
        view: {
          type: 'hash-map',
          mode: 'buckets',
          input: [...keys],
          curIdx,
          title: `哈希槽 table[0..4]（hash = key % ${cap}）`,
          entries: buckets.map((list, idx) => ({
            key: `槽 ${idx}`,
            val: list.length ? list.join(' → ') : '空',
            hit: idx === activeBucket,
          })),
        },
      });
    };

    snap('info', '初始化 5 个槽', '准备用 hash(key) = key % 5 依次插入 [12, 7, 15, 22, 10]', 'init', -1);

    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const idx = k % cap;
      const isCol = buckets[idx].length > 0;
      if (isCol) collisions++;
      buckets[idx].push(k);
      snap(
        isCol ? 'swap' : 'sorted',
        isCol ? `槽 ${idx} 冲突挂链` : `放入槽 ${idx}`,
        `${k} % 5 = ${idx}：${isCol ? `槽 ${idx} 已有元素，发生冲突！挂链形成 ${buckets[idx].join(' → ')}` : `槽 ${idx} 为空，直接放入 ${k}`}`,
        'insert',
        i,
        idx
      );
    }

    snap('done', '插入完成', `全部插入完毕！共发生 ${collisions} 次哈希冲突，均通过链地址法安全解决`, 'done', keys.length);
    return frames;
  },
};

// ============================================================
// 5. 布隆过滤器 (Bloom Filter)
// ============================================================
const bfJava = [
  'void add(String s) {',
  '    bits[h1(s) % m] = true; // 多个哈希函数分别把对应位置 1',
  '    bits[h2(s) % m] = true;',
  '}',
  'boolean mightContain(String s) {',
  '    // 只要有一位为 0 → 100% 不存在！全为 1 → 可能存在',
  '    return bits[h1(s) % m] && bits[h2(s) % m];',
  '}',
].join('\n');

const bfPython = [
  'def add(s):',
  '    bits[h1(s) % m] = 1  # 多个哈希函数把对应位置 1',
  '    bits[h2(s) % m] = 1',
  'def might_contain(s):',
  '    # 只要有一位是 0 → 100% 不存在；全为 1 → 可能存在',
  '    return bool(bits[h1(s) % m] and bits[h2(s) % m])',
].join('\n');

const bfGo = [
  'func add(s string) {',
  '    bits[h1(s)%m] = true // 多个哈希函数把对应位置 1',
  '    bits[h2(s)%m] = true',
  '}',
  'func mightContain(s string) bool {',
  '    // 只要有一位是 false → 一定不存在；全为 true → 可能存在',
  '    return bits[h1(s)%m] && bits[h2(s)%m]',
  '}',
].join('\n');

export const bloomFilterAlgo = {
  id: 'bloom-filter',
  name: '布隆过滤器',
  enName: 'Bloom Filter',
  category: 'hash',
  tag: '高并发必备',
  viewType: 'bloom',
  analogy: '🎯 像一排 12 个指纹打卡灯：存一个词时用 2 个哈希函数点亮 2 盏灯；查询时只要有一盏灯没亮，就 100% 没存过；全亮则“大概率存在”（可能被别人点亮误判）！',
  steps: [
    '用极省内存的 bit 位数组（初始全 0）+ k 个独立哈希函数',
    '插入元素时，算出 k 个哈希下标，把对应位全部置为 1',
    '查询元素时：任一位为 0 必不存在（零漏报）；全为 1 则可能存在（允许极低误判）',
  ],
  complexity: {
    avg: 'O(k)',
    space: '极省空间（bit 级）',
    note: 'Redis 防止缓存穿透、爬虫 URL 去重、黑名单过滤的核心利器',
  },
  code: { java: bfJava, python: bfPython, go: bfGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    add: { java: 3, python: 3, go: 3 },
    query: { java: 7, python: 6, go: 7 },
  },
  generateFrames() {
    const bits = Array(12).fill(0);
    const frames = [];

    const snap = (action, badge, desc, step, word, pos, resultText) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已点亮位数', primaryVal: bits.reduce((a, b) => a + b, 0) },
        view: {
          type: 'bloom',
          bits: [...bits],
          word,
          positions: pos,
          resultText,
        },
      });
    };

    snap('info', '初始化位数组', '12 位 bit 数组初始全 0，配 2 个哈希函数 h1、h2', 'init', '—', [], '等待写入');

    // 插入 apple -> 位置 2, 7
    bits[2] = 1;
    bits[7] = 1;
    snap('pivot', '插入 "apple"', 'h1("apple")=2, h2("apple")=7 → 点亮 bit[2] 和 bit[7]', 'add', 'apple', [2, 7], '已写入 "apple"');

    // 插入 banana -> 位置 4, 10
    bits[4] = 1;
    bits[10] = 1;
    snap('pivot', '插入 "banana"', 'h1("banana")=4, h2("banana")=10 → 点亮 bit[4] 和 bit[10]', 'add', 'banana', [4, 10], '已写入 "banana"');

    // 查询 apple -> 2, 7 全 1
    snap('sorted', '查询 "apple"', '检查 bit[2]=1 且 bit[7]=1，全部为 1 → 判断“可能存在”', 'query', 'apple', [2, 7], '结果：可能存在 ✅');

    // 查询 grape -> 2, 9（bit[9]=0）
    snap('done', '查询 "grape"', '检查 bit[2]=1 但 bit[9]=0！只要有 0 就 100% 确定 "grape" 不存在！', 'query', 'grape', [2, 9], '结果：一定不存在 ❌');

    return frames;
  },
};
