// 数组与字符串：移动零 (LC 283)、盛最多水的容器 (LC 11)、无重复最长子串 (LC 3)、三数之和 (LC 15)

// ============================================================
// 1. LC 283. 移动零 (Move Zeroes)
// ============================================================
const mzJava = [
  'void moveZeroes(int[] nums) {',
  '    int slow = 0; // slow 指向下一个非零元素该放的位置',
  '    for (int fast = 0; fast < nums.length; fast++) {',
  '        if (nums[fast] != 0) {',
  '            swap(nums, slow, fast); // 把非零元素换到前面',
  '            slow++;',
  '        }',
  '    }',
  '}',
].join('\n');

const mzPython = [
  'def move_zeroes(nums):',
  '    slow = 0  # slow 指向下一个非零元素该放的位置',
  '    for fast in range(len(nums)):',
  '        if nums[fast] != 0:',
  '            nums[slow], nums[fast] = nums[fast], nums[slow]',
  '            slow += 1',
].join('\n');

const mzGo = [
  'func moveZeroes(nums []int) {',
  '    slow := 0 // slow 指向下一个非零元素该放的位置',
  '    for fast := 0; fast < len(nums); fast++ {',
  '        if nums[fast] != 0 {',
  '            nums[slow], nums[fast] = nums[fast], nums[slow]',
  '            slow++',
  '        }',
  '    }',
  '}',
].join('\n');

export const moveZeroesAlgo = {
  id: 'move-zeroes',
  name: '移动零',
  enName: 'Move Zeroes',
  category: 'array',
  tag: 'LC 283',
  viewType: 'array-search',
  analogy: '🧹 像扫地一样：fast 指针负责在前面找“非零元素”，一找到就甩给后面的 slow 指针站好，所有 0 自然就被挤到了末尾！',
  steps: [
    '定义快慢双指针 slow = 0（非零区末尾）与 fast（探索指针）',
    'fast 遇到 0 直接跳过；遇到非 0 就与 slow 交换，并让 slow 右移',
    '遍历完一遍，所有非零数保持原顺序排在前面，0 全部落在后面',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(1)',
    note: '快慢双指针原地修改数组的经典入门题（LC 283），只需一次扫描',
  },
  code: { java: mzJava, python: mzPython, go: mzGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    skip: { java: 4, python: 4, go: 4 },
    swap: { java: 5, python: 5, go: 5 },
    done: { java: 9, python: 6, go: 9 },
  },
  generateFrames() {
    const nums = [0, 1, 0, 3, 12];
    let slow = 0;
    let swaps = 0;
    const frames = [];

    const push = (action, badge, desc, step, extra = {}) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '交换次数', primaryVal: swaps },
        view: {
          type: 'array-search',
          array: [...nums],
          meta: [`非零有序区 [0 .. ${slow - 1}]`, `slow = ${slow}`],
          activeRange: [0, Math.max(0, slow - 1)],
          ...extra,
        },
      });
    };

    push('info', '初始化', '数组 [0, 1, 0, 3, 12]：准备用快慢指针把非零元素原地挪到左侧', 'init', {
      activeRange: [0, nums.length - 1],
      pointers: { 0: 'slow/fast' },
    });

    for (let fast = 0; fast < nums.length; fast++) {
      if (nums[fast] === 0) {
        push('compare', '跳过 0', `nums[${fast}] == 0，跳过不动，fast 继续向右`, 'skip', {
          comparing: [fast],
          pointers: { [slow]: slow === fast ? 's/f' : 'slow', [fast]: slow === fast ? 's/f' : 'fast' },
        });
      } else {
        [nums[slow], nums[fast]] = [nums[fast], nums[slow]];
        swaps++;
        const sIdx = slow;
        slow++;
        push('swap', '交换非零', `发现非零数 ${nums[sIdx]}，与 slow(${sIdx}) 交换，slow 推进到 ${slow}`, 'swap', {
          pivot: [sIdx, fast],
          pointers: { [sIdx]: '已归位', [fast]: sIdx === fast ? '已归位' : '换出0' },
        });
      }
    }

    push('done', '完成', `移动完成！结果 [${nums.join(', ')}]，非零元素相对顺序完全保留`, 'done', {
      found: [0, 1, 2],
      activeRange: [0, nums.length - 1],
    });
    return frames;
  },
};

// ============================================================
// 2. LC 11. 盛最多水的容器 (Container With Most Water)
// ============================================================
const waterJava = [
  'int maxArea(int[] h) {',
  '    int l = 0, r = h.length - 1, ans = 0;',
  '    while (l < r) {',
  '        int area = Math.min(h[l], h[r]) * (r - l); // 短板决定水位',
  '        ans = Math.max(ans, area);',
  '        if (h[l] < h[r]) l++; // 谁短谁往里缩，才有机会遇到更高板！',
  '        else r--;',
  '    }',
  '    return ans;',
  '}',
].join('\n');

const waterPython = [
  'def max_area(h):',
  '    l, r, ans = 0, len(h) - 1, 0',
  '    while l < r:',
  '        area = min(h[l], h[r]) * (r - l)  # 短板决定水位',
  '        ans = max(ans, area)',
  '        if h[l] < h[r]: l += 1  # 谁短移动谁',
  '        else: r -= 1',
  '    return ans',
].join('\n');

const waterGo = [
  'func maxArea(h []int) int {',
  '    l, r, ans := 0, len(h)-1, 0',
  '    for l < r {',
  '        area := min(h[l], h[r]) * (r - l) // 短板决定水位',
  '        if area > ans { ans = area }',
  '        if h[l] < h[r] { l++ } else { r-- } // 谁短移动谁',
  '    }',
  '    return ans',
  '}',
].join('\n');

export const containerWaterAlgo = {
  id: 'container-water',
  name: '盛最多水的容器',
  enName: 'Container With Most Water',
  category: 'array',
  tag: 'LC 11',
  viewType: 'water-container',
  analogy: '💧 木桶盛水由“短板”决定：两块隔板从最宽两端向中间夹逼，宽度每次减 1，唯有把较短的那块板往里挪，才有可能碰到更高的板子把水量做大！',
  steps: [
    '左右指针 l = 0、r = n - 1 从最宽处开始，算当前面积 min(h[l], h[r]) × (r - l)',
    '刷新历史最大水量 ans',
    '哪边木板矮就向内移动哪边指针（移动高板只会让宽度变小且水位绝不会变高）',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(1)',
    note: '对撞双指针 + 贪心剪枝的教科书典范（LC 11），从 O(n²) 暴力直降 O(n)',
  },
  code: { java: waterJava, python: waterPython, go: waterGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    calc: { java: 4, python: 4, go: 4 },
    moveL: { java: 6, python: 6, go: 6 },
    moveR: { java: 7, python: 7, go: 6 },
    done: { java: 9, python: 8, go: 8 },
  },
  generateFrames() {
    const h = [1, 8, 6, 2, 5, 4, 8, 3, 7];
    let l = 0;
    let r = h.length - 1;
    let best = 0;
    let bestPair = [0, r];
    const frames = [];

    const push = (action, badge, desc, step, curArea) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '最大水量', primaryVal: best },
        view: {
          type: 'water-container',
          heights: [...h],
          left: l,
          right: r,
          curArea,
          bestArea: best,
          bestPair: [...bestPair],
        },
      });
    };

    push('info', '初始化', '双指针分别放在最左(0)与最右(8)，准备计算盛水面积', 'init', 0);

    while (l < r) {
      const minH = Math.min(h[l], h[r]);
      const area = minH * (r - l);
      const improved = area > best;
      if (improved) {
        best = area;
        bestPair = [l, r];
      }
      push(
        improved ? 'sorted' : 'compare',
        improved ? `新纪录 ${area}` : `面积 ${area}`,
        `l=${l}(高${h[l]}), r=${r}(高${h[r]}) → 宽 ${r - l} × 短板 ${minH} = ${area}${improved ? '（刷新最大！）' : ''}`,
        'calc',
        area
      );

      if (h[l] < h[r]) {
        l++;
        if (l < r) push('pivot', '左板矮→右移', `左侧木板更矮，l 右移至 ${l} 寻找更高木板`, 'moveL', 0);
      } else {
        r--;
        if (l < r) push('pivot', '右板矮→左移', `右侧木板不高于左侧，r 左移至 ${r} 寻找更高木板`, 'moveR', 0);
      }
    }

    l = bestPair[0];
    r = bestPair[1];
    push('done', '计算完成', `最大盛水面积 = ${best}（由下标 ${bestPair[0]} 高 ${h[bestPair[0]]} 与下标 ${bestPair[1]} 高 ${h[bestPair[1]]} 围成）！`, 'done', best);
    return frames;
  },
};

// ============================================================
// 3. LC 3. 无重复字符的最长子串 (Sliding Window)
// ============================================================
const lswJava = [
  'int lengthOfLongestSubstring(String s) {',
  '    Set<Character> win = new HashSet<>();',
  '    int left = 0, ans = 0;',
  '    for (int right = 0; right < s.length(); right++) {',
  '        char c = s.charAt(right);',
  '        while (win.contains(c)) { // 窗口内已有重复字符，左端收缩',
  '            win.remove(s.charAt(left++));',
  '        }',
  '        win.add(c);',
  '        ans = Math.max(ans, right - left + 1);',
  '    }',
  '    return ans;',
  '}',
].join('\n');

const lswPython = [
  'def length_of_longest_substring(s):',
  '    win, left, ans = set(), 0, 0',
  '    for right, c in enumerate(s):',
  '        while c in win:  # 窗口内有重复字符，左端收缩',
  '            win.remove(s[left]); left += 1',
  '        win.add(c)',
  '        ans = max(ans, right - left + 1)',
  '    return ans',
].join('\n');

const lswGo = [
  'func lengthOfLongestSubstring(s string) int {',
  '    win := map[byte]bool{}',
  '    left, ans := 0, 0',
  '    for right := 0; right < len(s); right++ {',
  '        for win[s[right]] { // 重复则左端收缩',
  '            delete(win, s[left]); left++',
  '        }',
  '        win[s[right]] = true',
  '        if right-left+1 > ans { ans = right - left + 1 }',
  '    }',
  '    return ans',
  '}',
].join('\n');

export const longestSubstringAlgo = {
  id: 'longest-substring',
  name: '无重复最长子串',
  enName: 'Longest Substring',
  category: 'array',
  tag: 'LC 3',
  viewType: 'array-search',
  analogy: '🪟 像一扇会伸缩的毛毛虫窗户：右端不断吃进新字符扩大视野，一旦撞见窗口里已经有的重复字符，左端就吐出字符往前缩，直到窗口再次干净无重复！',
  steps: [
    '用 Set 维护当前窗口 [left..right] 内的字符集合',
    '右指针 right 每次吃进一个新字符 c；若 c 已在窗口中，循环弹出 left 字符并右移 left',
    '将 c 加入窗口，实时用窗口长度 right - left + 1 刷新最大长度 ans',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(min(n, Σ))',
    note: 'LeetCode 第 3 题、滑动窗口面试出镜率第一名（Σ 为字符集大小）',
  },
  code: { java: lswJava, python: lswPython, go: lswGo },
  lineMap: {
    init: { java: 3, python: 2, go: 3 },
    shrink: { java: 7, python: 5, go: 6 },
    expand: { java: 10, python: 7, go: 9 },
    done: { java: 12, python: 8, go: 11 },
  },
  generateFrames() {
    const chars = 'abcabcbb'.split('');
    const win = new Set();
    let left = 0;
    let ans = 0;
    let bestRange = [0, 0];
    const frames = [];

    const push = (action, badge, desc, step, right, extra = {}) => {
      const ptrs = {};
      if (left <= right) {
        ptrs[left] = left === right ? 'L/R' : 'L';
        if (left !== right) ptrs[right] = 'R';
      }
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '最长长度', primaryVal: ans },
        view: {
          type: 'array-search',
          array: [...chars],
          meta: [`当前窗口 "${chars.slice(left, right + 1).join('')}" (长 ${Math.max(0, right - left + 1)})`, `历史最长 = ${ans}`],
          activeRange: left <= right ? [left, right] : [0, -1],
          pointers: ptrs,
          ...extra,
        },
      });
    };

    push('info', '初始化', '字符串 "abcabcbb"，准备用滑动窗口寻找无重复字符的最长子串', 'init', -1, {
      activeRange: [0, chars.length - 1],
      pointers: { 0: '起点' },
    });

    for (let right = 0; right < chars.length; right++) {
      const c = chars[right];
      while (win.has(c)) {
        const removed = chars[left];
        win.delete(removed);
        left++;
        push('swap', '重复收缩', `右端遇到重复字符 '${c}'，左端弹出 '${removed}'，left 缩至 ${left}`, 'shrink', right, {
          comparing: [right],
        });
      }
      win.add(c);
      const len = right - left + 1;
      const isNew = len > ans;
      if (isNew) {
        ans = len;
        bestRange = [left, right];
      }
      push(
        isNew ? 'sorted' : 'pivot',
        isNew ? `窗口刷新=${ans}` : `窗口扩至 ${len}`,
        `右端吃进 '${c}'，当前无重复子串 "${chars.slice(left, right + 1).join('')}"，长度 ${len}`,
        'expand',
        right
      );
    }

    const foundIdx = [];
    for (let i = bestRange[0]; i <= bestRange[1]; i++) foundIdx.push(i);
    frames.push({
      action: 'done',
      badge: '完成',
      desc: `无重复字符的最长子串长度为 ${ans}（如 "${chars.slice(bestRange[0], bestRange[1] + 1).join('')}"）`,
      step: 'done',
      stats: { primaryLabel: '最长长度', primaryVal: ans },
      view: {
        type: 'array-search',
        array: [...chars],
        meta: [`最长无重复子串 = "${chars.slice(bestRange[0], bestRange[1] + 1).join('')}"`, `最终答案 = ${ans}`],
        activeRange: bestRange,
        found: foundIdx,
      },
    });
    return frames;
  },
};

// ============================================================
// 4. LC 15. 三数之和 (3Sum)
// ============================================================
const tsJava = [
  'List<List<Integer>> threeSum(int[] nums) {',
  '    Arrays.sort(nums); // 1. 先升序排序，方便双指针与去重',
  '    for (int i = 0; i < nums.length - 2; i++) {',
  '        if (i > 0 && nums[i] == nums[i - 1]) continue; // 去重 i',
  '        int l = i + 1, r = nums.length - 1;',
  '        while (l < r) {',
  '            int sum = nums[i] + nums[l] + nums[r];',
  '            if (sum == 0) { res.add(List.of(nums[i], nums[l++], nums[r--])); }',
  '            else if (sum < 0) l++; // 和太小，左指针右移变大',
  '            else r--;              // 和太大，右指针左移变小',
  '        }',
  '    }',
  '    return res;',
  '}',
].join('\n');

const tsPython = [
  'def three_sum(nums):',
  '    nums.sort()  # 1. 先升序排序，方便双指针与去重',
  '    for i in range(len(nums) - 2):',
  '        if i > 0 and nums[i] == nums[i - 1]: continue',
  '        l, r = i + 1, len(nums) - 1',
  '        while l < r:',
  '            s = nums[i] + nums[l] + nums[r]',
  '            if s == 0: res.append([nums[i], nums[l], nums[r]]); l += 1; r -= 1',
  '            elif s < 0: l += 1',
  '            else: r -= 1',
  '    return res',
].join('\n');

const tsGo = [
  'func threeSum(nums []int) [][]int {',
  '    sort.Ints(nums) // 1. 先升序排序',
  '    for i := 0; i < len(nums)-2; i++ {',
  '        if i > 0 && nums[i] == nums[i-1] { continue }',
  '        l, r := i+1, len(nums)-1',
  '        for l < r {',
  '            sum := nums[i] + nums[l] + nums[r]',
  '            if sum == 0 { res = append(res, []int{nums[i], nums[l], nums[r]}); l++; r-- }',
  '            else if sum < 0 { l++ } else { r-- }',
  '        }',
  '    }',
  '    return res',
  '}',
].join('\n');

export const threeSumAlgo = {
  id: 'three-sum',
  name: '三数之和',
  enName: '3Sum',
  category: 'array',
  tag: 'LC 15',
  viewType: 'array-search',
  analogy: '⚖️ 先把数组升序排好队：固定最左边的“队长 i”，剩下两人在右边用对撞双指针配平天平——加起来太小就左指针右移变大，太大就右指针左移变小！',
  steps: [
    '先将数组升序排序，重复数字相邻方便跳过避免重复三元组',
    '外层固定第一个数 nums[i]（遇到与前一个相同直接 continue 去重）',
    '内层用双指针 l = i+1, r = n-1 夹逼，按 sum 与 0 的大小关系移动指针',
  ],
  complexity: {
    avg: 'O(n²)',
    space: 'O(1)',
    note: 'LeetCode 15 面试超高频题；核心是“排序 + 固定一维 + 双指针降维 + 去重”',
  },
  code: { java: tsJava, python: tsPython, go: tsGo },
  lineMap: {
    sort: { java: 2, python: 2, go: 2 },
    skipDup: { java: 4, python: 4, go: 4 },
    found: { java: 8, python: 8, go: 8 },
    moveL: { java: 9, python: 9, go: 9 },
    moveR: { java: 10, python: 10, go: 9 },
    done: { java: 13, python: 11, go: 12 },
  },
  generateFrames() {
    const nums = [-4, -1, -1, 0, 1, 2];
    const res = [];
    const frames = [];

    const push = (action, badge, desc, step, extra = {}) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已找三元组', primaryVal: res.length },
        view: {
          type: 'array-search',
          array: [...nums],
          meta: [`已排序数组`, `已收集：${res.length ? res.map((x) => `[${x.join(',')}]`).join(' ') : '暂无'}`],
          activeRange: [0, nums.length - 1],
          ...extra,
        },
      });
    };

    push('info', '升序排好', '原数组 [-1,0,1,2,-1,-4] 排序后为 [-4,-1,-1,0,1,2]，开始固定 i 双指针夹逼', 'sort');

    for (let i = 0; i < nums.length - 2; i++) {
      if (nums[i] > 0) break;
      if (i > 0 && nums[i] === nums[i - 1]) {
        push('compare', '跳过重复 i', `nums[${i}]=${nums[i]} 与前一位相同，直接跳过避免重复解`, 'skipDup', {
          comparing: [i],
          pointers: { [i]: '重复跳过' },
        });
        continue;
      }
      let l = i + 1;
      let r = nums.length - 1;
      while (l < r) {
        const sum = nums[i] + nums[l] + nums[r];
        if (sum === 0) {
          res.push([nums[i], nums[l], nums[r]]);
          push('sorted', '命中和=0', `${nums[i]} + ${nums[l]} + ${nums[r]} = 0！收集 [${nums[i]}, ${nums[l]}, ${nums[r]}]`, 'found', {
            found: [i, l, r],
            pointers: { [i]: 'i', [l]: 'L', [r]: 'R' },
          });
          while (l < r && nums[l] === nums[l + 1]) l++;
          while (l < r && nums[r] === nums[r - 1]) r--;
          l++;
          r--;
        } else if (sum < 0) {
          push('compare', `和=${sum} < 0`, `${nums[i]} + ${nums[l]} + ${nums[r]} = ${sum} < 0，左指针 L 右移增大总和`, 'moveL', {
            pivot: [i],
            comparing: [l, r],
            pointers: { [i]: 'i', [l]: 'L→', [r]: 'R' },
          });
          l++;
        } else {
          push('compare', `和=${sum} > 0`, `${nums[i]} + ${nums[l]} + ${nums[r]} = ${sum} > 0，右指针 R 左移减小总和`, 'moveR', {
            pivot: [i],
            comparing: [l, r],
            pointers: { [i]: 'i', [l]: 'L', [r]: '←R' },
          });
          r--;
        }
      }
    }

    push('done', '完成', `搜索完成！共找到 ${res.length} 组不重复三元组：[-1,-1,2] 与 [-1,0,1]`, 'done');
    return frames;
  },
};

// ============================================================
// 5. 动态数组扩容 (Dynamic Array Resizing)
// ============================================================
const daJava = [
  'void add(int val) {',
  '    if (size == cap) { // 容量满，触发 2 倍扩容！',
  '        cap *= 2;',
  '        int[] next = new int[cap];',
  '        System.arraycopy(data, 0, next, 0, size); // 拷贝旧元素',
  '        data = next;',
  '    }',
  '    data[size++] = val; // 均摊 O(1) 追加到末尾',
  '}',
].join('\n');

const daPython = [
  'def append(val):',
  '    if size == cap:  # 容量满，触发 2 倍扩容',
  '        cap *= 2',
  '        nxt = [None] * cap',
  '        nxt[:size] = data[:size]  # 拷贝旧元素',
  '        data = nxt',
  '    data[size] = val; size += 1',
].join('\n');

const daGo = [
  'func appendVal(val int) {',
  '    if size == cap { // 容量满，触发 2 倍扩容',
  '        cap *= 2',
  '        next := make([]int, cap)',
  '        copy(next, data[:size]) // 拷贝旧元素',
  '        data = next',
  '    }',
  '    data[size] = val; size++',
  '}',
].join('\n');

export const dynamicArrayAlgo = {
  id: 'dynamic-array',
  name: '动态数组扩容',
  enName: 'Dynamic Array',
  category: 'array',
  tag: '底层原理',
  viewType: 'array-search',
  analogy: '🏠 像租房子住：最初只租 2 个房间，住满第 3 个人来时，直接换租 2 倍大的 4 居室并把旧家具搬过去；虽然搬家偶尔费劲，但平摊到每次入住平均只需 O(1)！',
  steps: [
    '维护实际元素数 size 与底层数组容量 cap（初始 cap = 2）',
    '追加元素时如果 size < cap，直接写入 data[size++]，耗时 O(1)',
    '当 size == cap 时申请 2 倍新数组、把旧元素整体搬家，再写入新元素',
  ],
  complexity: {
    avg: '均摊 O(1)',
    space: 'O(n)',
    note: 'Java ArrayList / Python list / Go slice 底层核心机制（倍增策略保证均摊常数）',
  },
  code: { java: daJava, python: daPython, go: daGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    grow: { java: 5, python: 5, go: 5 },
    append: { java: 8, python: 7, go: 8 },
  },
  generateFrames() {
    let cap = 2;
    let size = 0;
    let arr = ['_', '_'];
    const toAdd = [10, 20, 30, 40, 50];
    const frames = [];

    const snap = (action, badge, desc, step, extra = {}) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '容量 cap', primaryVal: cap },
        view: {
          type: 'array-search',
          array: [...arr],
          meta: [`已用 size = ${size}`, `总容量 cap = ${cap}`],
          activeRange: [0, Math.max(0, size - 1)],
          ...extra,
        },
      });
    };

    snap('info', '初始容量 2', '底层分配容量 cap = 2 的连续数组，准备依次追加 [10, 20, 30, 40, 50]', 'init', {
      activeRange: [0, 1],
    });

    for (const val of toAdd) {
      if (size === cap) {
        cap *= 2;
        const next = Array(cap).fill('_');
        for (let i = 0; i < size; i++) next[i] = arr[i];
        arr = next;
        snap('swap', `2倍扩容 → ${cap}`, `size == ${size} 已满！申请新容量 cap = ${cap} 并将 ${size} 个旧元素拷贝搬家`, 'grow', {
          comparing: Array.from({ length: size }, (_, i) => i),
        });
      }
      arr[size] = val;
      const idx = size;
      size++;
      snap(
        val === 50 ? 'done' : 'sorted',
        `追加 ${val}`,
        `O(1) 写入 data[${idx}] = ${val}（当前 size=${size}, cap=${cap}）`,
        'append',
        { found: [idx], pointers: { [idx]: '新写入' } }
      );
    }

    return frames;
  },
};

// ============================================================
// 6. LC 303. 前缀和与区间查询 (Prefix Sum)
// ============================================================
const preJava = [
  'int[] pre = new int[nums.length + 1];',
  'for (int i = 0; i < nums.length; i++) {',
  '    pre[i + 1] = pre[i] + nums[i]; // 预处理前缀和',
  '}',
  '// 查询闭区间 [L, R] 的和只需 O(1) 一次减法！',
  'int rangeSum(int L, int R) {',
  '    return pre[R + 1] - pre[L];',
  '}',
].join('\n');

const prePython = [
  'pre = [0] * (len(nums) + 1)',
  'for i, x in enumerate(nums):',
  '    pre[i + 1] = pre[i] + x  # 预处理前缀和',
  '# 查询闭区间 [L, R] 的和只需 O(1) 一次减法',
  'def range_sum(L, R):',
  '    return pre[R + 1] - pre[L]',
].join('\n');

const preGo = [
  'pre := make([]int, len(nums)+1)',
  'for i, x := range nums {',
  '    pre[i+1] = pre[i] + x // 预处理前缀和',
  '}',
  '// 查询闭区间 [L, R] 的和只需 O(1) 一次减法',
  'func rangeSum(L, R int) int {',
  '    return pre[R+1] - pre[L]',
  '}',
].join('\n');

export const prefixSumAlgo = {
  id: 'prefix-sum',
  name: '前缀和（区间和查询）',
  enName: 'Prefix Sum',
  category: 'array',
  tag: 'LC 303',
  viewType: 'dp1d',
  analogy: '🧾 像记账本的“累计余额”：提前算好每天为止的总开销 pre[]，想知道第 2 天到第 4 天花了多少钱，直接用第 4 天累计减去第 1 天累计，O(1) 秒出！',
  steps: [
    '开辟长度 n + 1 的前缀和数组 pre[]，设 pre[0] = 0',
    '递推 pre[i + 1] = pre[i] + nums[i]，表示前 i+1 个元素之和',
    '任意区间 [L..R] 的和 = pre[R + 1] - pre[L]，多次查询均摊 O(1)',
  ],
  complexity: {
    avg: '查询 O(1)',
    space: 'O(n)',
    note: '区间和预处理神器（LC 303）；配合 HashMap 可 O(n) 秒杀 LC 560 和为 K 的子数组',
  },
  code: { java: preJava, python: prePython, go: preGo },
  lineMap: {
    init: { java: 1, python: 1, go: 1 },
    build: { java: 3, python: 3, go: 3 },
    query: { java: 7, python: 6, go: 7 },
  },
  generateFrames() {
    const nums = [2, 4, 1, 5, 3];
    const pre = Array(nums.length + 1).fill(null);
    pre[0] = 0;
    const frames = [];
    const title = `原数组 nums = [${nums.join(', ')}] ｜ pre[i] = 前 i 个数之和`;

    frames.push({
      action: 'info',
      badge: '初始化',
      desc: '初始化 pre[0] = 0，准备 O(n) 预处理前缀和数组',
      step: 'init',
      stats: { primaryLabel: '目标查询', primaryVal: '[1..3]' },
      view: { type: 'dp1d', title, dp: [...pre], activeIdx: 0, fromIndices: [], formula: 'pre[0] = 0' },
    });

    for (let i = 0; i < nums.length; i++) {
      pre[i + 1] = pre[i] + nums[i];
      frames.push({
        action: 'pivot',
        badge: `算 pre[${i + 1}]`,
        desc: `pre[${i + 1}] = pre[${i}](${pre[i]}) + nums[${i}](${nums[i]}) = ${pre[i + 1]}`,
        step: 'build',
        stats: { primaryLabel: `pre[${i + 1}]`, primaryVal: pre[i + 1] },
        view: {
          type: 'dp1d',
          title,
          dp: [...pre],
          activeIdx: i + 1,
          fromIndices: [i],
          formula: `pre[${i + 1}] = ${pre[i]} + ${nums[i]} = ${pre[i + 1]}`,
        },
      });
    }

    const ans = pre[4] - pre[1]; // [1..3] => 4 + 1 + 5 = 10
    frames.push({
      action: 'done',
      badge: 'O(1) 区间查询',
      desc: `查询区间 [1..3] (4+1+5)：直接用 pre[4](${pre[4]}) - pre[1](${pre[1]}) = ${ans}！`,
      step: 'query',
      stats: { primaryLabel: '区间[1..3]和', primaryVal: ans },
      view: {
        type: 'dp1d',
        title,
        dp: [...pre],
        activeIdx: 4,
        fromIndices: [1],
        formula: `sum[1..3] = pre[4] - pre[1] = ${pre[4]} - ${pre[1]} = ${ans}`,
      },
    });

    return frames;
  },
};

// ============================================================
// 7. LC 56. 合并区间 (Merge Intervals)
// ============================================================
const miJava = [
  'int[][] merge(int[][] intervals) {',
  '    Arrays.sort(intervals, (a, b) -> a[0] - b[0]); // 1. 按左端点升序',
  '    List<int[]> res = new ArrayList<>();',
  '    for (int[] cur : intervals) {',
  '        if (res.isEmpty() || cur[0] > res.get(res.size()-1)[1]) {',
  '            res.add(cur); // 不重叠，直接开启新区间',
  '        } else {',
  '            // 有重叠，拉长末尾区间的右边界！',
  '            res.get(res.size()-1)[1] = Math.max(res.get(res.size()-1)[1], cur[1]);',
  '        }',
  '    }',
  '    return res.toArray(new int[0][]);',
  '}',
].join('\n');

const miPython = [
  'def merge(intervals):',
  '    intervals.sort(key=lambda x: x[0])  # 1. 按左端点升序',
  '    res = []',
  '    for s, e in intervals:',
  '        if not res or s > res[-1][1]:',
  '            res.append([s, e])          # 不重叠，新增区间',
  '        else:',
  '            res[-1][1] = max(res[-1][1], e)  # 重叠，拉长右边界',
  '    return res',
].join('\n');

const miGo = [
  'func merge(ivs [][]int) [][]int {',
  '    sort.Slice(ivs, func(i, j int) bool { return ivs[i][0] < ivs[j][0] })',
  '    var res [][]int',
  '    for _, cur := range ivs {',
  '        if len(res) == 0 || cur[0] > res[len(res)-1][1] {',
  '            res = append(res, cur) // 不重叠，新增',
  '        } else if cur[1] > res[len(res)-1][1] {',
  '            res[len(res)-1][1] = cur[1] // 重叠，拉长右边界',
  '        }',
  '    }',
  '    return res',
  '}',
].join('\n');

export const mergeIntervalsAlgo = {
  id: 'merge-intervals',
  name: '合并区间',
  enName: 'Merge Intervals',
  category: 'array',
  tag: 'LC 56',
  viewType: 'intervals',
  analogy: '📏 把所有线段按起点从左到右摆好：拿下一根线段跟结果里最后一根比，接得上就把尾巴拉长融合成一根，接不上就另起一根！',
  steps: [
    '先按区间左端点 start 升序排序，保证可能重叠的区间紧挨在一起',
    '遍历每个区间：若其起点 > 结果末尾区间的终点，说明断开，直接加入结果',
    '否则有重叠，用 max(末尾终点, 当前终点) 合并拉长右边界',
  ],
  complexity: {
    avg: 'O(n log n)',
    space: 'O(n)',
    note: 'LeetCode 56 区间类第一高频面试题，排序 + 单次线性扫描搞定',
  },
  code: { java: miJava, python: miPython, go: miGo },
  lineMap: {
    sort: { java: 2, python: 2, go: 2 },
    add: { java: 6, python: 6, go: 6 },
    merge: { java: 9, python: 8, go: 8 },
    done: { java: 12, python: 9, go: 11 },
  },
  generateFrames() {
    const raw = [
      { id: 'I1', s: 1, e: 3 },
      { id: 'I2', s: 2, e: 6 },
      { id: 'I3', s: 8, e: 10 },
      { id: 'I4', s: 9, e: 12 },
      { id: 'I5', s: 15, e: 18 },
    ];
    const merged = [];
    const frames = [];

    const snap = (action, badge, desc, step, curIdx = -1) => {
      const items = [
        ...raw.map((it, i) => ({
          ...it,
          status: i === curIdx ? 'current' : i < curIdx ? 'skipped' : 'pending',
        })),
        ...merged.map((m, idx) => ({ id: `合${idx + 1}`, s: m[0], e: m[1], status: 'picked' })),
      ];
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '合并后区间数', primaryVal: merged.length },
        view: {
          type: 'intervals',
          maxTime: 18,
          lastEnd: merged.length ? merged[merged.length - 1][1] : 0,
          items,
        },
      });
    };

    snap('info', '按起点排序', '输入 5 个区间已按左端点升序排好，准备逐个扫描合并', 'sort');

    for (let i = 0; i < raw.length; i++) {
      const cur = raw[i];
      if (!merged.length || cur.s > merged[merged.length - 1][1]) {
        merged.push([cur.s, cur.e]);
        snap('pivot', `新增 [${cur.s},${cur.e}]`, `与前段不重叠，将 [${cur.s}, ${cur.e}] 作为新合并段加入结果`, 'add', i);
      } else {
        const last = merged[merged.length - 1];
        const prevEnd = last[1];
        last[1] = Math.max(last[1], cur.e);
        snap('sorted', `重叠融合`, `[${cur.s}, ${cur.e}] 与 [${last[0]}, ${prevEnd}] 重叠，右边界拉长至 ${last[1]}！`, 'merge', i);
      }
    }

    snap('done', '合并完成', `合并完成！最终得到 ${merged.length} 个不重叠区间：${merged.map((m) => `[${m[0]},${m[1]}]`).join('、')}`, 'done', raw.length);
    return frames;
  },
};

// ============================================================
// 8. LC 28. KMP 字符串匹配 (KMP Search)
// ============================================================
const kmpJava = [
  'int strStr(String txt, String pat) {',
  '    int[] next = buildNext(pat); // 预处理最长相等前后缀表',
  '    int j = 0;',
  '    for (int i = 0; i < txt.length(); i++) {',
  '        while (j > 0 && txt.charAt(i) != pat.charAt(j)) {',
  '            j = next[j - 1]; // 失配时借助 next[] 跳过重复比对！',
  '        }',
  '        if (txt.charAt(i) == pat.charAt(j)) j++;',
  '        if (j == pat.length()) return i - j + 1; // 完全匹配！',
  '    }',
  '    return -1;',
  '}',
].join('\n');

const kmpPython = [
  'def kmp_search(txt, pat):',
  '    nxt = build_next(pat)  # 预处理最长相等前后缀表',
  '    j = 0',
  '    for i, ch in enumerate(txt):',
  '        while j > 0 and ch != pat[j]:',
  '            j = nxt[j - 1]  # 失配时查表回退，主串指针 i 永不回头！',
  '        if ch == pat[j]: j += 1',
  '        if j == len(pat): return i - j + 1',
  '    return -1',
].join('\n');

const kmpGo = [
  'func kmpSearch(txt, pat string) int {',
  '    next := buildNext(pat) // 预处理最长相等前后缀表',
  '    j := 0',
  '    for i := 0; i < len(txt); i++ {',
  '        for j > 0 && txt[i] != pat[j] {',
  '            j = next[j-1] // 失配查表跳步，主串 i 不回退',
  '        }',
  '        if txt[i] == pat[j] { j++ }',
  '        if j == len(pat) { return i - j + 1 }',
  '    }',
  '    return -1',
  '}',
].join('\n');

export const kmpSearchAlgo = {
  id: 'kmp-search',
  name: 'KMP 字符串匹配',
  enName: 'KMP Search',
  category: 'array',
  tag: 'LC 28',
  viewType: 'kmp',
  analogy: '⏩ 暴力匹配每次失配都傻傻退回原点重来；KMP 提前算好模式串的 next[]“记忆表”，失配时主串指针 i 绝不回头，只让模式串按表一步滑到位！',
  steps: [
    '先算模式串的 next[] 数组（每个前缀的最长相等真前后缀长度）',
    '主串指针 i 一路向右永不回退；字符相等时 i、j 同步推进',
    '字符失配时，模式串指针 j 按 next[j-1] 跳回已匹配后缀处继续比对',
  ],
  complexity: {
    avg: 'O(n + m)',
    space: 'O(m)',
    note: '字符串匹配殿堂级算法（LC 28），把暴力 O(n·m) 优化到严格线性 O(n + m)',
  },
  code: { java: kmpJava, python: kmpPython, go: kmpGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    match: { java: 8, python: 7, go: 8 },
    fallback: { java: 6, python: 6, go: 6 },
    found: { java: 9, python: 8, go: 9 },
  },
  generateFrames() {
    const txt = 'ababcabcacbab';
    const pat = 'abcac';
    // pat = "abcac" 的 next[] = [0, 0, 0, 1, 0]
    const next = [0, 0, 0, 1, 0];
    let j = 0;
    let compares = 0;
    const frames = [];

    const snap = (action, badge, desc, step, i, curJ, matchedStart = -1) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '比对次数', primaryVal: compares },
        view: {
          type: 'kmp',
          txt,
          pat,
          next,
          i,
          j: curJ,
          offset: matchedStart >= 0 ? matchedStart : Math.max(0, i - curJ),
          matchedStart,
        },
      });
    };

    snap('info', '预处理 next[]', `主串 "${txt}" 查找模式串 "${pat}"，已算好 next = [${next.join(', ')}]`, 'init', 0, 0);

    for (let i = 0; i < txt.length; i++) {
      while (j > 0 && txt[i] !== pat[j]) {
        compares++;
        const prevJ = j;
        j = next[j - 1];
        snap(
          'swap',
          `失配查表跳步`,
          `txt[${i}]='${txt[i]}' ≠ pat[${prevJ}]='${pat[prevJ]}'，j 查 next[${prevJ - 1}] 回退到 ${j}（i 不回头！）`,
          'fallback',
          i,
          j
        );
      }
      compares++;
      if (txt[i] === pat[j]) {
        j++;
        if (j === pat.length) {
          const start = i - j + 1;
          snap('done', '完全匹配！', `全部匹配成功！模式串 "${pat}" 首次出现在主串下标 ${start}`, 'found', i, j - 1, start);
          break;
        } else {
          snap('sorted', `匹配 '${txt[i]}'`, `txt[${i}] == pat[${j - 1}] == '${txt[i]}'，已连续匹配 ${j} 位`, 'match', i, j - 1);
        }
      } else {
        snap('compare', `不匹配右移`, `txt[${i}]='${txt[i]}' ≠ pat[0]='${pat[0]}'，主串指针 i 右移`, 'match', i, 0);
      }
    }

    return frames;
  },
};
