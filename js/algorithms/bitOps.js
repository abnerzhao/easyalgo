// 位运算：只出现一次的数字 (LC 136)、位 1 的个数 (LC 191)

function toBin8(n) {
  return (n >>> 0).toString(2).padStart(8, '0');
}

// ============================================================
// 1. LC 136. 只出现一次的数字（异或消消乐）
// ============================================================
const snJava = [
  'int singleNumber(int[] nums) {',
  '    int ans = 0;',
  '    for (int num : nums) {',
  '        ans ^= num; // 核心：x ^ x = 0，x ^ 0 = x，成对自动抵消！',
  '    }',
  '    return ans;',
  '}',
].join('\n');

const snPython = [
  'def single_number(nums):',
  '    ans = 0',
  '    for num in nums:',
  '        ans ^= num  # 成对数字异或自动归零，剩下落单者！',
  '    return ans',
].join('\n');

const snGo = [
  'func singleNumber(nums []int) int {',
  '    ans := 0',
  '    for _, num := range nums {',
  '        ans ^= num // 成对数字异或自动归零！',
  '    }',
  '    return ans',
  '}',
].join('\n');

export const singleNumberAlgo = {
  id: 'single-number',
  name: '只出现一次的数字',
  enName: 'Single Number (XOR)',
  category: 'bit-ops',
  tag: 'LC 136',
  viewType: 'bit-ops',
  analogy: '✨ 异或（^）自带“成对消消乐”魔法：任何数和自己异或等于 0（a^a=0），和 0 异或等于自己（a^0=a），把整个数组全异或一遍，成对的统统灰飞烟灭，只剩落单的那个！',
  steps: [
    '初始化 ans = 0',
    '遍历数组，把每个数字与 ans 做按位异或（相同为 0，不同为 1）',
    '因为异或满足交换律，所有成对元素两两抵消为 0，最终 ans 就是唯一落单的数',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(1)',
    note: '不需哈希表、O(1) 空间的位运算神解（LC 136）',
  },
  code: { java: snJava, python: snPython, go: snGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    xor: { java: 4, python: 4, go: 4 },
    done: { java: 6, python: 5, go: 6 },
  },
  generateFrames() {
    const nums = [4, 1, 2, 1, 2];
    let ans = 0;
    const frames = [];

    frames.push({
      action: 'info',
      badge: '初始化 ans=0',
      desc: '数组 [4, 1, 2, 1, 2] 中只有一个数落单，准备逐个按位异或 ^',
      step: 'init',
      stats: { primaryLabel: '当前 ans', primaryVal: 0 },
      view: {
        type: 'bit-ops',
        rows: [
          { label: 'ans (0)', bits: toBin8(0), role: 'result' },
        ],
        note: '规则：相同位为 0，不同位为 1（a ^ a = 0）',
      },
    });

    for (let i = 0; i < nums.length; i++) {
      const prev = ans;
      const num = nums[i];
      ans ^= num;
      frames.push({
        action: i === nums.length - 1 ? 'done' : 'pivot',
        badge: `ans ^ ${num} = ${ans}`,
        desc: `${prev} ^ ${num} = ${ans}${i === nums.length - 1 ? '（成对的 1 和 2 已全部抵消，落单者就是 4！）' : ''}`,
        step: i === nums.length - 1 ? 'done' : 'xor',
        stats: { primaryLabel: '当前 ans', primaryVal: ans },
        view: {
          type: 'bit-ops',
          rows: [
            { label: `旧 ans (${prev})`, bits: toBin8(prev), role: 'a' },
            { label: `^ num (${num})`, bits: toBin8(num), role: 'b' },
            { label: `= 新 ans (${ans})`, bits: toBin8(ans), role: 'result' },
          ],
          note: `已处理下标 0..${i}：[${nums.slice(0, i + 1).join(' ^ ')}] = ${ans}`,
        },
      });
    }

    return frames;
  },
};

// ============================================================
// 2. LC 191. 位 1 的个数（Brian Kernighan 技巧）
// ============================================================
const hwJava = [
  'int hammingWeight(int n) {',
  '    int count = 0;',
  '    while (n != 0) {',
  '        n = n & (n - 1); // 神奇公式：每次精准消掉最右边的一个 1！',
  '        count++;',
  '    }',
  '    return count;',
  '}',
].join('\n');

const hwPython = [
  'def hamming_weight(n):',
  '    count = 0',
  '    while n:',
  '        n &= n - 1  # 每次精准消掉最右边的一个 1！',
  '        count += 1',
  '    return count',
].join('\n');

const hwGo = [
  'func hammingWeight(n uint32) int {',
  '    count := 0',
  '    for n != 0 {',
  '        n &= n - 1 // 每次精准消掉最右边的一个 1！',
  '        count++',
  '    }',
  '    return count',
  '}',
].join('\n');

export const hammingWeightAlgo = {
  id: 'hamming-weight',
  name: '位 1 的个数',
  enName: 'Number of 1 Bits',
  category: 'bit-ops',
  tag: 'LC 191',
  viewType: 'bit-ops',
  analogy: '🎯 不用傻傻把 32 位全检查一遍：n & (n - 1) 像一把精准狙击枪，每开一枪就恰好抹掉二进制最右边的那个 1，有几个 1 就循环几次！',
  steps: [
    '把 n 减 1 会让最右边的 1 变成 0、它右边所有 0 变成 1',
    '再与原数做按位与 n & (n - 1)，最右边的 1 瞬间被精准消去，count + 1',
    '重复直到 n == 0，循环次数就是二进制中 1 的总个数',
  ],
  complexity: {
    avg: 'O(k) (k为1的个数)',
    space: 'O(1)',
    note: '位运算必背核心公式 n & (n - 1)（LC 191 / LC 231 判断 2 的幂均用此招）',
  },
  code: { java: hwJava, python: hwPython, go: hwGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    clear: { java: 4, python: 4, go: 4 },
    done: { java: 7, python: 6, go: 7 },
  },
  generateFrames() {
    let n = 11; // 00001011，含 3 个 1
    let count = 0;
    const frames = [];

    frames.push({
      action: 'info',
      badge: '初始 n = 11',
      desc: '十进制 11 的二进制为 00001011，准备用 n & (n - 1) 逐个消去最右边的 1',
      step: 'init',
      stats: { primaryLabel: '已消 1 个数', primaryVal: 0 },
      view: {
        type: 'bit-ops',
        rows: [{ label: 'n (11)', bits: toBin8(11), role: 'result' }],
        note: '只需循环 k 次（k = 1 的个数）即可数完',
      },
    });

    while (n !== 0) {
      const prev = n;
      const minus1 = n - 1;
      n = n & minus1;
      count++;
      frames.push({
        action: n === 0 ? 'done' : 'sorted',
        badge: `消去第 ${count} 个 1`,
        desc: `${prev} & ${minus1} = ${n}：最右边的 1 被精准抹去！count = ${count}`,
        step: n === 0 ? 'done' : 'clear',
        stats: { primaryLabel: '已消 1 个数', primaryVal: count },
        view: {
          type: 'bit-ops',
          rows: [
            { label: `n (${prev})`, bits: toBin8(prev), role: 'a' },
            { label: `& n-1 (${minus1})`, bits: toBin8(minus1), role: 'b' },
            { label: `= 新 n (${n})`, bits: toBin8(n), role: 'result' },
          ],
          note: n === 0 ? `n 归零，11 的二进制中共含 ${count} 个 1！` : `剩余 n = ${n}，继续消下一个 1`,
        },
      });
    }

    return frames;
  },
};
