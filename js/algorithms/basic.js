// 基础比较排序：冒泡排序、选择排序、插入排序

function makeFrame(arr, opts = {}) {
  return {
    array: [...arr],
    action: opts.action || 'info',
    badge: opts.badge || '步骤',
    desc: opts.desc || '',
    line: opts.line || 1,
    highlights: {
      active: opts.active || [],
      comparing: opts.comparing || [],
      swapping: opts.swapping || [],
      pivot: opts.pivot || [],
      sorted: opts.sorted || [],
      group: opts.group || [],
    },
    pointers: opts.pointers || {},
    range: opts.range || null,
    pivotValue: opts.pivotValue ?? null,
    aux: opts.aux || null,
    stats: {
      comparisons: opts.comparisons ?? 0,
      swaps: opts.swaps ?? 0,
    },
  };
}

function rangeIdx(start, end) {
  const res = [];
  for (let i = start; i <= end; i++) res.push(i);
  return res;
}

// ============================================================
// 1. 冒泡排序 (Bubble Sort)
// ============================================================
const bubbleJavaCode = [
  'void bubbleSort(int[] arr) {',
  '    int n = arr.length;',
  '    for (int i = 0; i < n - 1; i++) {',
  '        boolean swapped = false; // 记录本轮是否发生交换',
  '        for (int j = 0; j < n - 1 - i; j++) {',
  '            // 相邻两两比较，大的往后冒泡',
  '            if (arr[j] > arr[j + 1]) {',
  '                swap(arr, j, j + 1);',
  '                swapped = true;',
  '            }',
  '        }',
  '        // 若整轮没交换，说明已经完全有序，提前结束',
  '        if (!swapped) break;',
  '    }',
  '}',
].join('\n');

const bubblePythonCode = [
  'def bubble_sort(arr):',
  '    n = len(arr)',
  '    for i in range(n - 1):',
  '        swapped = False  # 记录本轮是否发生交换',
  '        for j in range(n - 1 - i):',
  '            # 相邻两两比较，大的往后冒泡',
  '            if arr[j] > arr[j + 1]:',
  '                arr[j], arr[j + 1] = arr[j + 1], arr[j]',
  '                swapped = True',
  '        # 若整轮没交换，说明已有序，提前结束',
  '        if not swapped:',
  '            break',
].join('\n');

const bubbleGoCode = [
  'func bubbleSort(arr []int) {',
  '    n := len(arr)',
  '    for i := 0; i < n-1; i++ {',
  '        swapped := false // 记录本轮是否发生交换',
  '        for j := 0; j < n-1-i; j++ {',
  '            // 相邻两两比较，大的往后冒泡',
  '            if arr[j] > arr[j+1] {',
  '                arr[j], arr[j+1] = arr[j+1], arr[j]',
  '                swapped = true',
  '            }',
  '        }',
  '        if !swapped { break } // 提前结束',
  '    }',
  '}',
].join('\n');

export const bubbleSortAlgo = {
  id: 'bubble',
  name: '冒泡排序',
  enName: 'Bubble Sort',
  category: 'sort',
  subCategory: '基础比较排序',
  viewType: 'bars',
  defaultData: [38, 27, 43, 15, 9, 62, 21, 50],
  analogy: '🫧 像水里的气泡一样：每轮从头到尾两两比较，较大的数一步步“咕噜咕噜”浮到最右边就位。',
  steps: [
    '从左到右两两比较相邻元素，前大后小就交换',
    '每走完一轮，当前最大的数就会稳稳落在末尾',
    '若某一轮全程没有发生交换，说明已有序，直接提前收工',
  ],
  complexity: {
    avg: 'O(n²)',
    worst: 'O(n²)',
    best: 'O(n)',
    space: 'O(1)',
    stable: true,
    note: '实现最简单；适合教学或几乎有序的小数组',
  },
  javaCode: bubbleJavaCode,
  code: { java: bubbleJavaCode, python: bubblePythonCode, go: bubbleGoCode },
  langLines: {
    python: { 1: 1, 3: 3, 7: 7, 8: 8, 13: 11, 15: 12 },
    go: { 1: 1, 3: 3, 7: 7, 8: 8, 13: 12, 15: 14 },
  },
  generateFrames(input) {
    const arr = [...input];
    const n = arr.length;
    const frames = [];
    let comparisons = 0;
    let swaps = 0;
    let sorted = [];

    frames.push(makeFrame(arr, {
      action: 'info',
      badge: '开始',
      desc: `准备对 ${n} 个元素进行冒泡排序`,
      line: 1,
      comparisons,
      swaps,
    }));

    if (n <= 1) {
      frames.push(makeFrame(arr, {
        action: 'done',
        badge: '完成',
        desc: '数组已有序，冒泡排序完成！',
        line: 15,
        sorted: rangeIdx(0, n - 1),
        comparisons,
        swaps,
      }));
      return frames;
    }

    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - 1 - i; j++) {
        comparisons++;
        const needSwap = arr[j] > arr[j + 1];
        frames.push(makeFrame(arr, {
          action: 'compare',
          badge: '比较',
          desc: `第 ${i + 1} 轮：比较 arr[${j}]=${arr[j]} 和 arr[${j + 1}]=${arr[j + 1]}，${needSwap ? '前者更大，需要交换' : '顺序正确，不交换'}`,
          line: 7,
          comparing: [j, j + 1],
          sorted: [...sorted],
          pointers: { [j]: 'j', [j + 1]: 'j+1' },
          comparisons,
          swaps,
        }));

        if (needSwap) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swaps++;
          swapped = true;
          frames.push(makeFrame(arr, {
            action: 'swap',
            badge: '交换',
            desc: `交换 ${arr[j + 1]} 和 ${arr[j]}，较大的数向右冒泡一步`,
            line: 8,
            swapping: [j, j + 1],
            sorted: [...sorted],
            pointers: { [j]: 'j', [j + 1]: 'j+1' },
            comparisons,
            swaps,
          }));
        }
      }

      const fixedIdx = n - 1 - i;
      sorted = rangeIdx(fixedIdx, n - 1);

      if (!swapped) {
        frames.push(makeFrame(arr, {
          action: 'sorted',
          badge: '提前结束',
          desc: `第 ${i + 1} 轮未发生任何交换，剩余元素已全部有序！`,
          line: 13,
          sorted: rangeIdx(0, n - 1),
          comparisons,
          swaps,
        }));
        break;
      } else {
        frames.push(makeFrame(arr, {
          action: 'sorted',
          badge: '就位',
          desc: `第 ${i + 1} 轮结束，最大值 ${arr[fixedIdx]} 已冒泡到位置 ${fixedIdx}`,
          line: 3,
          sorted: [...sorted],
          comparisons,
          swaps,
        }));
      }
    }

    frames.push(makeFrame(arr, {
      action: 'done',
      badge: '完成',
      desc: `冒泡排序完成！共比较 ${comparisons} 次，交换 ${swaps} 次`,
      line: 15,
      sorted: rangeIdx(0, n - 1),
      comparisons,
      swaps,
    }));

    return frames;
  },
};

// ============================================================
// 2. 选择排序 (Selection Sort)
// ============================================================
const selectionJavaCode = [
  'void selectionSort(int[] arr) {',
  '    int n = arr.length;',
  '    for (int i = 0; i < n - 1; i++) {',
  '        int minIdx = i; // 先假设当前位置就是最小值',
  '        for (int j = i + 1; j < n; j++) {',
  '            // 扫描未排序区间，寻找更小的元素',
  '            if (arr[j] < arr[minIdx]) {',
  '                minIdx = j;',
  '            }',
  '        }',
  '        // 把找到的最小值放到本轮开头位置 i',
  '        if (minIdx != i) swap(arr, i, minIdx);',
  '    }',
  '}',
].join('\n');

const selectionPythonCode = [
  'def selection_sort(arr):',
  '    n = len(arr)',
  '    for i in range(n - 1):',
  '        min_idx = i  # 先假设当前位置就是最小值',
  '        for j in range(i + 1, n):',
  '            # 扫描未排序区间，寻找更小的元素',
  '            if arr[j] < arr[min_idx]:',
  '                min_idx = j',
  '        # 把找到的最小值放到本轮开头位置 i',
  '        if min_idx != i:',
  '            arr[i], arr[min_idx] = arr[min_idx], arr[i]',
].join('\n');

const selectionGoCode = [
  'func selectionSort(arr []int) {',
  '    n := len(arr)',
  '    for i := 0; i < n-1; i++ {',
  '        minIdx := i // 先假设当前位置就是最小值',
  '        for j := i + 1; j < n; j++ {',
  '            // 扫描未排序区间，寻找更小的元素',
  '            if arr[j] < arr[minIdx] {',
  '                minIdx = j',
  '            }',
  '        }',
  '        if minIdx != i {',
  '            arr[i], arr[minIdx] = arr[minIdx], arr[i]',
  '        }',
  '    }',
  '}',
].join('\n');

export const selectionSortAlgo = {
  id: 'selection',
  name: '选择排序',
  enName: 'Selection Sort',
  category: 'sort',
  subCategory: '基础比较排序',
  viewType: 'bars',
  defaultData: [38, 27, 43, 15, 9, 62, 21, 50],
  analogy: '🎯 像体育课按身高排队列：每轮扫一眼剩下的人，挑出最矮的那个，直接请到队伍最前面站好。',
  steps: [
    '把数组分成“左侧已排序”和“右侧未排序”两段',
    '每轮遍历右侧，记住最小值的下标 minIdx',
    '扫完后把 minIdx 与本轮起点 i 交换，每轮最多交换 1 次',
  ],
  complexity: {
    avg: 'O(n²)',
    worst: 'O(n²)',
    best: 'O(n²)',
    space: 'O(1)',
    stable: false,
    note: '交换次数最少（最多 n-1 次），但无论数据是否有序都要 O(n²) 次比较',
  },
  javaCode: selectionJavaCode,
  code: { java: selectionJavaCode, python: selectionPythonCode, go: selectionGoCode },
  langLines: {
    python: { 1: 1, 3: 3, 4: 4, 7: 7, 8: 8, 12: 11, 14: 11 },
    go: { 1: 1, 3: 3, 4: 4, 7: 7, 8: 8, 12: 12, 14: 15 },
  },
  generateFrames(input) {
    const arr = [...input];
    const n = arr.length;
    const frames = [];
    let comparisons = 0;
    let swaps = 0;

    frames.push(makeFrame(arr, {
      action: 'info',
      badge: '开始',
      desc: `准备对 ${n} 个元素进行选择排序`,
      line: 1,
      comparisons,
      swaps,
    }));

    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      const sorted = rangeIdx(0, i - 1);

      frames.push(makeFrame(arr, {
        action: 'pivot',
        badge: '初始最小',
        desc: `第 ${i + 1} 轮：先假设 arr[${i}]=${arr[i]} 是未排序区间的最小值`,
        line: 4,
        pivot: [minIdx],
        sorted,
        pointers: { [i]: 'i/min' },
        comparisons,
        swaps,
      }));

      for (let j = i + 1; j < n; j++) {
        comparisons++;
        const isSmaller = arr[j] < arr[minIdx];
        const pointers = { [i]: 'i', [minIdx]: minIdx === i ? 'i/min' : 'min', [j]: 'j' };

        frames.push(makeFrame(arr, {
          action: 'compare',
          badge: '比较',
          desc: `扫描 arr[${j}]=${arr[j]} 与当前最小 ${arr[minIdx]}：${isSmaller ? '发现更小值，更新 minIdx' : '不更小，继续扫描'}`,
          line: 7,
          comparing: [j],
          pivot: [minIdx],
          sorted,
          pointers,
          comparisons,
          swaps,
        }));

        if (isSmaller) {
          minIdx = j;
          frames.push(makeFrame(arr, {
            action: 'pivot',
            badge: '更新最小',
            desc: `更新最小值下标 minIdx = ${minIdx}（数值 ${arr[minIdx]}）`,
            line: 8,
            pivot: [minIdx],
            sorted,
            pointers: { [i]: 'i', [minIdx]: 'min' },
            comparisons,
            swaps,
          }));
        }
      }

      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'swap',
          badge: '交换',
          desc: `将本轮最小值 ${arr[i]} 交换到位置 ${i}`,
          line: 12,
          swapping: [i, minIdx],
          sorted,
          pointers: { [i]: 'i', [minIdx]: 'min' },
          comparisons,
          swaps,
        }));
      }

      frames.push(makeFrame(arr, {
        action: 'sorted',
        badge: '就位',
        desc: `位置 ${i} 已确定为 ${arr[i]}`,
        line: 3,
        sorted: rangeIdx(0, i),
        comparisons,
        swaps,
      }));
    }

    frames.push(makeFrame(arr, {
      action: 'done',
      badge: '完成',
      desc: `选择排序完成！共比较 ${comparisons} 次，交换 ${swaps} 次`,
      line: 14,
      sorted: rangeIdx(0, n - 1),
      comparisons,
      swaps,
    }));

    return frames;
  },
};

// ============================================================
// 3. 插入排序 (Insertion Sort)
// ============================================================
const insertionJavaCode = [
  'void insertionSort(int[] arr) {',
  '    for (int i = 1; i < arr.length; i++) {',
  '        int key = arr[i]; // 摸起一张新牌',
  '        int j = i - 1;',
  '        // 在左侧有序区中，比 key 大的牌依次右移腾出空位',
  '        while (j >= 0 && arr[j] > key) {',
  '            arr[j + 1] = arr[j];',
  '            j--;',
  '        }',
  '        // 把新牌插进腾出来的空位',
  '        arr[j + 1] = key;',
  '    }',
  '}',
].join('\n');

const insertionPythonCode = [
  'def insertion_sort(arr):',
  '    for i in range(1, len(arr)):',
  '        key = arr[i]  # 摸起一张新牌',
  '        j = i - 1',
  '        # 比 key 大的牌依次右移腾出空位',
  '        while j >= 0 and arr[j] > key:',
  '            arr[j + 1] = arr[j]',
  '            j -= 1',
  '        # 把新牌插进腾出来的空位',
  '        arr[j + 1] = key',
].join('\n');

const insertionGoCode = [
  'func insertionSort(arr []int) {',
  '    for i := 1; i < len(arr); i++ {',
  '        key := arr[i] // 摸起一张新牌',
  '        j := i - 1',
  '        // 比 key 大的牌依次右移腾出空位',
  '        for j >= 0 && arr[j] > key {',
  '            arr[j+1] = arr[j]',
  '            j--',
  '        }',
  '        // 把新牌插进腾出来的空位',
  '        arr[j+1] = key',
  '    }',
  '}',
].join('\n');

export const insertionSortAlgo = {
  id: 'insertion',
  name: '插入排序',
  enName: 'Insertion Sort',
  category: 'sort',
  subCategory: '基础比较排序',
  viewType: 'bars',
  defaultData: [38, 27, 43, 15, 9, 62, 21, 50],
  analogy: '🃏 像打扑克时整理手牌：左手里的牌永远有序，右手每摸起一张新牌，就从右往左找到合适缝隙插进去。',
  steps: [
    '默认第 0 张牌已经有序，从第 1 张开始逐张取出作为 key',
    '把前面比 key 大的元素依次向右挪一格，腾出插入空位',
    '遇到不大于 key 的元素就停下，把 key 放入空位',
  ],
  complexity: {
    avg: 'O(n²)',
    worst: 'O(n²)',
    best: 'O(n)',
    space: 'O(1)',
    stable: true,
    note: '小规模或“基本有序”数组表现极佳，常被 TimSort/快排用作底层小数组优化',
  },
  javaCode: insertionJavaCode,
  code: { java: insertionJavaCode, python: insertionPythonCode, go: insertionGoCode },
  langLines: {
    python: { 1: 1, 3: 3, 6: 6, 7: 7, 11: 10, 13: 10 },
    go: { 1: 1, 3: 3, 6: 6, 7: 7, 11: 11, 13: 13 },
  },
  generateFrames(input) {
    const arr = [...input];
    const n = arr.length;
    const frames = [];
    let comparisons = 0;
    let swaps = 0;

    frames.push(makeFrame(arr, {
      action: 'info',
      badge: '开始',
      desc: '默认第 0 个元素已构成有序区，从下标 1 开始逐个插入',
      line: 1,
      sorted: n > 0 ? [0] : [],
      comparisons,
      swaps,
    }));

    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;

      frames.push(makeFrame(arr, {
        action: 'pivot',
        badge: '取新牌',
        desc: `取出 arr[${i}] = ${key} 作为待插入元素 key`,
        line: 3,
        pivot: [i],
        sorted: rangeIdx(0, i - 1),
        pointers: { [i]: `key=${key}` },
        comparisons,
        swaps,
      }));

      while (j >= 0) {
        comparisons++;
        const greater = arr[j] > key;
        frames.push(makeFrame(arr, {
          action: 'compare',
          badge: '比较',
          desc: `比较有序区 arr[${j}]=${arr[j]} 与 key=${key}：${greater ? '比 key 大，需右移腾位' : '不大于 key，找到插入位置！'}`,
          line: 6,
          comparing: [j],
          pivot: [j + 1],
          sorted: rangeIdx(0, i).filter((k) => k !== j && k !== j + 1),
          pointers: { [j]: 'j', [j + 1]: '空位' },
          comparisons,
          swaps,
        }));

        if (!greater) break;

        arr[j + 1] = arr[j];
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'overwrite',
          badge: '右移',
          desc: `将 ${arr[j]} 从位置 ${j} 右移到位置 ${j + 1}`,
          line: 7,
          swapping: [j + 1],
          sorted: rangeIdx(0, i).filter((k) => k !== j + 1),
          pointers: { [j]: '空位', [j + 1]: '右移' },
          comparisons,
          swaps,
        }));
        j--;
      }

      arr[j + 1] = key;
      swaps++;
      frames.push(makeFrame(arr, {
        action: 'sorted',
        badge: '插入',
        desc: `将 key = ${key} 插入到位置 ${j + 1}，前 ${i + 1} 个元素已有序`,
        line: 11,
        active: [j + 1],
        sorted: rangeIdx(0, i).filter((k) => k !== j + 1),
        pointers: { [j + 1]: '插入' },
        comparisons,
        swaps,
      }));
    }

    frames.push(makeFrame(arr, {
      action: 'done',
      badge: '完成',
      desc: `插入排序完成！共比较 ${comparisons} 次，移动 ${swaps} 次`,
      line: 13,
      sorted: rangeIdx(0, n - 1),
      comparisons,
      swaps,
    }));

    return frames;
  },
};
