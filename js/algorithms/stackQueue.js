// 栈与队列：有效的括号 (LC 20)、用栈实现队列 (LC 232)、每日温度-单调栈 (LC 739)

// ============================================================
// 1. LC 20. 有效的括号 (Valid Parentheses)
// ============================================================
const vpJava = [
  'boolean isValid(String s) {',
  '    Deque<Character> st = new ArrayDeque<>();',
  '    for (char c : s.toCharArray()) {',
  '        if (c == \'(\' || c == \'{\' || c == \'[\') {',
  '            st.push(c); // 左括号直接压栈等待配对',
  '        } else {',
  '            if (st.isEmpty() || !match(st.pop(), c)) return false;',
  '        }',
  '    }',
  '    return st.isEmpty(); // 全部消完栈空才有效',
  '}',
].join('\n');

const vpPython = [
  'def is_valid(s):',
  '    st, pairs = [], {")": "(", "}": "{", "]": "["}',
  '    for c in s:',
  '        if c in "({[":',
  '            st.append(c)  # 左括号压栈等待配对',
  '        else:',
  '            if not st or st.pop() != pairs[c]: return False',
  '    return not st  # 栈空才算全部配对成功',
].join('\n');

const vpGo = [
  'func isValid(s string) bool {',
  '    var st []byte',
  '    pairs := map[byte]byte{\')\': \'(\', \'}\': \'{\', \']\': \'[\'}',
  '    for i := 0; i < len(s); i++ {',
  '        c := s[i]',
  '        if c == \'(\' || c == \'{\' || c == \'[\' { st = append(st, c) }',
  '        else {',
  '            if len(st) == 0 || st[len(st)-1] != pairs[c] { return false }',
  '            st = st[:len(st)-1]',
  '        }',
  '    }',
  '    return len(st) == 0',
  '}',
].join('\n');

export const validParenthesesAlgo = {
  id: 'valid-parentheses',
  name: '有效的括号',
  enName: 'Valid Parentheses',
  category: 'stack-queue',
  tag: 'LC 20',
  viewType: 'stack-queue',
  analogy: '🧩 像俄罗斯方块消消乐：左括号依次叠进栈里，遇到右括号时，必须跟栈顶“最近放进去”的左括号正好配成一对才能消掉！',
  steps: [
    '从左到右扫描字符串，遇到左括号 ( { [ 直接入栈',
    '遇到右括号时弹出栈顶检查：若栈空或不配对立刻返回 false',
    '扫完后如果栈刚好为空，说明所有括号成对消除，返回 true',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(n)',
    note: '栈 LIFO（后进先出）特性最经典入门题（LC 20）',
  },
  code: { java: vpJava, python: vpPython, go: vpGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    push: { java: 5, python: 5, go: 6 },
    pop: { java: 7, python: 7, go: 8 },
    done: { java: 10, python: 8, go: 12 },
  },
  generateFrames() {
    const chars = '({[]})'.split('');
    const pairs = { ')': '(', '}': '{', ']': '[' };
    const st = [];
    const frames = [];

    const snap = (action, badge, desc, step, curIdx) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '栈内元素', primaryVal: st.length },
        view: {
          type: 'stack-queue',
          mode: 'single-stack',
          input: [...chars],
          curIdx,
          stackName: '括号栈 stack',
          stack: [...st],
          valid: action === 'done',
        },
      });
    };

    snap('info', '开始扫描', '检查字符串 "({[]})" 是否为有效括号，初始栈为空', 'init', -1);

    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      if ('({['.includes(c)) {
        st.push(c);
        snap('pivot', `入栈 '${c}'`, `遇到左括号 '${c}'，压入栈顶等待匹配`, 'push', i);
      } else {
        const top = st.pop();
        snap('sorted', `匹配出栈`, `遇到右括号 '${c}'，与栈顶 '${top}' 完美配对并弹出！`, 'pop', i);
      }
    }

    snap('done', '括号有效', '扫描结束且栈为空，返回 true！', 'done', chars.length);
    return frames;
  },
};

// ============================================================
// 2. LC 232. 用栈实现队列 (Implement Queue using Stacks)
// ============================================================
const qsJava = [
  'class MyQueue {',
  '    Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();',
  '    void push(int x) { in.push(x); } // 入队直接进输入栈',
  '    int pop() {',
  '        if (out.isEmpty()) { // 输出栈空了，把输入栈一次性全倒进来！',
  '            while (!in.isEmpty()) out.push(in.pop());',
  '        }',
  '        return out.pop();',
  '    }',
  '}',
].join('\n');

const qsPython = [
  'class MyQueue:',
  '    def __init__(self): self.in_st, self.out_st = [], []',
  '    def push(self, x): self.in_st.append(x)  # 直接进输入栈',
  '    def pop(self):',
  '        if not self.out_st:  # 输出栈空了，一次性倒腾过来',
  '            while self.in_st: self.out_st.append(self.in_st.pop())',
  '        return self.out_st.pop()',
].join('\n');

const qsGo = [
  'type MyQueue struct { in, out []int }',
  'func (q *MyQueue) Push(x int) { q.in = append(q.in, x) }',
  'func (q *MyQueue) Pop() int {',
  '    if len(q.out) == 0 { // 输出栈空了，把输入栈一次性倒过来',
  '        for len(q.in) > 0 {',
  '            n := len(q.in); q.out = append(q.out, q.in[n-1]); q.in = q.in[:n-1]',
  '        }',
  '    }',
  '    val := q.out[len(q.out)-1]; q.out = q.out[:len(q.out)-1]',
  '    return val',
  '}',
].join('\n');

export const queueByStacksAlgo = {
  id: 'queue-by-stacks',
  name: '用栈实现队列',
  enName: 'Queue Using Stacks',
  category: 'stack-queue',
  tag: 'LC 232',
  viewType: 'stack-queue',
  analogy: '🥤 负负得正！把 1、2、3 倒进杯子 A（栈底是 1），出队时再把 A 整杯倒进杯子 B，1 就翻到了最上面，实现了“先进先出”！',
  steps: [
    '准备两个栈：输入栈 inStack 专管 push，输出栈 outStack 专管 pop',
    'push 时直接压入 inStack，完全不费事',
    'pop 时若 outStack 为空，把 inStack 元素一次性全部倒进 outStack（顺序反转），再弹栈顶',
  ],
  complexity: {
    avg: '均摊 O(1)',
    space: 'O(n)',
    note: '每个元素最多入 in、倒 out、出 out 各一次，所以均摊复杂度 O(1)（LC 232）',
  },
  code: { java: qsJava, python: qsPython, go: qsGo },
  lineMap: {
    init: { java: 2, python: 2, go: 1 },
    push: { java: 3, python: 3, go: 2 },
    pour: { java: 6, python: 6, go: 6 },
    pop: { java: 8, python: 7, go: 9 },
  },
  generateFrames() {
    const inSt = [];
    const outSt = [];
    const popped = [];
    const frames = [];

    const snap = (action, badge, desc, step) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已出队', primaryVal: popped.length },
        view: {
          type: 'stack-queue',
          mode: 'dual-stack',
          inStack: [...inSt],
          outStack: [...outSt],
          output: [...popped],
        },
      });
    };

    snap('info', '初始化', '双栈初始均为空：准备依次执行 push(1), push(2), push(3), pop(), push(4), pop()', 'init');

    for (const x of [1, 2, 3]) {
      inSt.push(x);
      snap('pivot', `push(${x})`, `入队 ${x}：直接压入输入栈 inStack`, 'push');
    }

    // 第一次 pop：倒栈
    while (inSt.length) {
      const v = inSt.pop();
      outSt.push(v);
      snap('compare', `倒栈 ${v}`, `outStack 为空，把 inStack 栈顶 ${v} 倒入 outStack（顺序翻转）`, 'pour');
    }
    const p1 = outSt.pop();
    popped.push(p1);
    snap('sorted', `pop() → ${p1}`, `从 outStack 弹出栈顶 ${p1}，正是最初先进队的 1！`, 'pop');

    inSt.push(4);
    snap('pivot', 'push(4)', '新元素 4 入队，直接进 inStack（不干扰 outStack 里的 2、3）', 'push');

    const p2 = outSt.pop();
    popped.push(p2);
    snap('done', `pop() → ${p2}`, `outStack 非空直接弹出 ${p2}！出队序列 [${popped.join(', ')}]，严格先进先出`, 'pop');

    return frames;
  },
};

// ============================================================
// 3. LC 739. 每日温度（单调栈）
// ============================================================
const dtJava = [
  'int[] dailyTemperatures(int[] temps) {',
  '    int[] ans = new int[temps.length];',
  '    Deque<Integer> st = new ArrayDeque<>(); // 单调递减栈存下标',
  '    for (int i = 0; i < temps.length; i++) {',
  '        while (!st.isEmpty() && temps[i] > temps[st.peek()]) {',
  '            int prev = st.pop();',
  '            ans[prev] = i - prev; // 等到更暖和的一天，结算天数！',
  '        }',
  '        st.push(i);',
  '    }',
  '    return ans;',
  '}',
].join('\n');

const dtPython = [
  'def daily_temperatures(temps):',
  '    ans, st = [0] * len(temps), []  # 单调递减栈存下标',
  '    for i, t in enumerate(temps):',
  '        while st and t > temps[st[-1]]:',
  '            prev = st.pop()',
  '            ans[prev] = i - prev  # 等到升温，结算等待天数',
  '        st.append(i)',
  '    return ans',
].join('\n');

const dtGo = [
  'func dailyTemperatures(temps []int) []int {',
  '    ans := make([]int, len(temps))',
  '    var st []int // 单调递减栈存下标',
  '    for i, t := range temps {',
  '        for len(st) > 0 && t > temps[st[len(st)-1]] {',
  '            prev := st[len(st)-1]; st = st[:len(st)-1]',
  '            ans[prev] = i - prev',
  '        }',
  '        st = append(st, i)',
  '    }',
  '    return ans',
  '}',
].join('\n');

export const dailyTemperaturesAlgo = {
  id: 'daily-temperatures',
  name: '每日温度（单调栈）',
  enName: 'Daily Temperatures',
  category: 'stack-queue',
  tag: 'LC 739',
  viewType: 'stack-queue',
  analogy: '🌡️ 把还没等到升温的日子放进栈里“排队等暖气”；只要今天比栈顶那天更暖和，就把栈顶弹出来结算“等了几天”，没升温的继续入栈等！',
  steps: [
    '维护一个存放“数组下标”的单调递减栈（栈底温度高、栈顶温度低）',
    '遍历第 i 天：只要今天温度 > 栈顶那天的温度，就弹栈并填 ans[prev] = i - prev',
    '把今天下标 i 压栈继续等待后续升温；最后留在栈里的答案保持 0',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(n)',
    note: '单调栈面试第一必考题（LC 739）；每个下标最多入栈 1 次、出栈 1 次',
  },
  code: { java: dtJava, python: dtPython, go: dtGo },
  lineMap: {
    init: { java: 3, python: 2, go: 3 },
    pop: { java: 7, python: 6, go: 7 },
    push: { java: 9, python: 7, go: 9 },
    done: { java: 11, python: 8, go: 11 },
  },
  generateFrames() {
    const temps = [73, 74, 75, 71, 69, 72, 76, 73];
    const ans = Array(temps.length).fill(0);
    const st = [];
    const frames = [];

    const snap = (action, badge, desc, step, curIdx) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '栈中待结算', primaryVal: st.length },
        view: {
          type: 'stack-queue',
          mode: 'mono-stack',
          input: [...temps],
          curIdx,
          stackName: '单调栈 (下标:温度)',
          stack: st.map((idx) => `${idx}:${temps[idx]}°`),
          result: [...ans],
        },
      });
    };

    snap('info', '初始化', '温度序列 [73, 74, 75, 71, 69, 72, 76, 73]，计算每天要等几天才升温', 'init', -1);

    for (let i = 0; i < temps.length; i++) {
      while (st.length && temps[i] > temps[st[st.length - 1]]) {
        const prev = st.pop();
        ans[prev] = i - prev;
        snap(
          'sorted',
          `结算第 ${prev} 天`,
          `第 ${i} 天(${temps[i]}°) > 栈顶第 ${prev} 天(${temps[prev]}°)，弹栈填 ans[${prev}] = ${i} - ${prev} = ${ans[prev]} 天`,
          'pop',
          i
        );
      }
      st.push(i);
      snap('pivot', `第 ${i} 天入栈`, `将第 ${i} 天（${temps[i]}°）压入单调栈等待后续升温`, 'push', i);
    }

    snap('done', '计算完成', `全部扫描完成！等待天数结果：[${ans.join(', ')}]`, 'done', temps.length);
    return frames;
  },
};

// ============================================================
// 4. LC 239. 滑动窗口最大值（单调队列）
// ============================================================
const swmJava = [
  'int[] maxSlidingWindow(int[] nums, int k) {',
  '    Deque<Integer> dq = new ArrayDeque<>(); // 存下标，队头永远最大',
  '    for (int i = 0; i < nums.length; i++) {',
  '        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst(); // 踢过期队头',
  '        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast(); // 踢弱小队尾',
  '        dq.offerLast(i);',
  '        if (i >= k - 1) ans[i - k + 1] = nums[dq.peekFirst()]; // 记录窗口最大值',
  '    }',
  '    return ans;',
  '}',
].join('\n');

const swmPython = [
  'def max_sliding_window(nums, k):',
  '    dq, ans = deque(), []  # 存下标，队头永远最大',
  '    for i, x in enumerate(nums):',
  '        if dq and dq[0] <= i - k: dq.popleft()       # 踢过期队头',
  '        while dq and nums[dq[-1]] <= x: dq.pop()     # 踢弱小队尾',
  '        dq.append(i)',
  '        if i >= k - 1: ans.append(nums[dq[0]])       # 队头即窗口最大',
  '    return ans',
].join('\n');

const swmGo = [
  'func maxSlidingWindow(nums []int, k int) []int {',
  '    var dq, ans []int // 存下标，队头永远最大',
  '    for i, x := range nums {',
  '        if len(dq) > 0 && dq[0] <= i-k { dq = dq[1:] }       // 踢过期',
  '        for len(dq) > 0 && nums[dq[len(dq)-1]] <= x { dq = dq[:len(dq)-1] }',
  '        dq = append(dq, i)',
  '        if i >= k-1 { ans = append(ans, nums[dq[0]]) }',
  '    }',
  '    return ans',
  '}',
].join('\n');

export const slidingWindowMaxAlgo = {
  id: 'sliding-window-max',
  name: '滑动窗口最大值',
  enName: 'Sliding Window Max',
  category: 'stack-queue',
  tag: 'LC 239',
  viewType: 'stack-queue',
  analogy: '👑 像武林盟主擂台：新来的高手进队尾前，会把队里比他弱（值更小）的人全部赶走，因为他们永远没机会当老大；旧老大滑出窗口范围则自动退休！',
  steps: [
    '用双端队列 Deque 存数组下标，保持对应数值从队头到队尾严格递减',
    '每次右移窗口：先踢掉滑出窗口左界的队头，再从队尾踢掉所有 ≤ 当前值的数',
    '当前下标入队尾后，队头 nums[dq[0]] 就是当前窗口的最大值！',
  ],
  complexity: {
    avg: 'O(n)',
    space: 'O(k)',
    note: '单调队列 Hard 经典必刷题（LC 239），每个元素至多入队/出队 1 次',
  },
  code: { java: swmJava, python: swmPython, go: swmGo },
  lineMap: {
    init: { java: 2, python: 2, go: 2 },
    update: { java: 5, python: 5, go: 5 },
    record: { java: 7, python: 7, go: 7 },
    done: { java: 9, python: 8, go: 9 },
  },
  generateFrames() {
    const nums = [1, 3, -1, -3, 5, 3, 6, 7];
    const k = 3;
    const dq = [];
    const ans = [];
    const frames = [];

    const snap = (action, badge, desc, step, curIdx) => {
      frames.push({
        action,
        badge,
        desc,
        step,
        stats: { primaryLabel: '已产出窗口', primaryVal: ans.length },
        view: {
          type: 'stack-queue',
          mode: 'mono-stack',
          input: [...nums],
          curIdx,
          stackName: '单调队列 (头→尾递减)',
          stack: [...dq].reverse().map((idx) => `[${idx}]:${nums[idx]}`),
          result: [...ans],
        },
      });
    };

    snap('info', '初始化 k=3', '数组 [1,3,-1,-3,5,3,6,7]，窗口大小 k = 3，单调队列队头始终保持最大值', 'init', -1);

    for (let i = 0; i < nums.length; i++) {
      if (dq.length && dq[0] <= i - k) dq.shift();
      while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
      dq.push(i);
      if (i >= k - 1) {
        const winMax = nums[dq[0]];
        ans.push(winMax);
        snap(
          'sorted',
          `窗口最大 = ${winMax}`,
          `窗口 [${i - k + 1}..${i}] 形成，队头下标 ${dq[0]} 的值 ${winMax} 即本窗口最大值`,
          'record',
          i
        );
      } else {
        snap('pivot', `入队 ${nums[i]}`, `踢掉队尾更小元素后，下标 ${i}(${nums[i]}) 入队（窗口未满 k=3）`, 'update', i);
      }
    }

    snap('done', '计算完成', `全部 6 个滑动窗口的最大值为：[${ans.join(', ')}]`, 'done', nums.length);
    return frames;
  },
};
