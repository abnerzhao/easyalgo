// 高效比较排序：希尔排序、归并排序、快速排序、堆排序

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
// 4. 希尔排序 (Shell Sort)
// ============================================================
const shellJavaCode = [
  'void shellSort(int[] arr) {',
  '    int n = arr.length;',
  '    // 步长 gap 从 n/2 开始每次减半，直到 gap = 1',
  '    for (int gap = n / 2; gap > 0; gap /= 2) {',
  '        // 对相隔 gap 的同组元素做插入排序',
  '        for (int i = gap; i < n; i++) {',
  '            int key = arr[i];',
  '            int j = i;',
  '            while (j >= gap && arr[j - gap] > key) {',
  '                arr[j] = arr[j - gap];',
  '                j -= gap;',
  '            }',
  '            arr[j] = key;',
  '        }',
  '    }',
  '}',
].join('\n');

const shellPythonCode = [
  'def shell_sort(arr):',
  '    n = len(arr)',
  '    gap = n // 2  # 步长从 n//2 开始每次减半',
  '    while gap > 0:',
  '        # 对相隔 gap 的同组元素做插入排序',
  '        for i in range(gap, n):',
  '            key, j = arr[i], i',
  '            while j >= gap and arr[j - gap] > key:',
  '                arr[j] = arr[j - gap]',
  '                j -= gap',
  '            arr[j] = key',
  '        gap //= 2',
].join('\n');

const shellGoCode = [
  'func shellSort(arr []int) {',
  '    n := len(arr)',
  '    // 步长 gap 从 n/2 开始每次减半',
  '    for gap := n / 2; gap > 0; gap /= 2 {',
  '        for i := gap; i < n; i++ {',
  '            key, j := arr[i], i',
  '            for j >= gap && arr[j-gap] > key {',
  '                arr[j] = arr[j-gap]',
  '                j -= gap',
  '            }',
  '            arr[j] = key',
  '        }',
  '    }',
  '}',
].join('\n');

export const shellSortAlgo = {
  id: 'shell',
  name: '希尔排序',
  enName: 'Shell Sort',
  category: 'sort',
  subCategory: '高效比较排序',
  viewType: 'bars',
  defaultData: [38, 27, 43, 15, 9, 62, 21, 50],
  analogy: '🪜 插入排序的升级版：先按大步长 gap 把数组拆成几组“粗理牌”，让小数字大跨步往前跳；步长缩到 1 时数组已基本有序，最后微调秒完成！',
  steps: [
    '选定初始步长 gap = n / 2，把相隔 gap 的元素看作同一组',
    '对每组分别做插入排序，消除大跨度的逆序',
    '不断将 gap 减半重复分组排序，直到 gap = 1 完成最终精调',
  ],
  complexity: {
    avg: 'O(n^1.3)',
    worst: 'O(n²)',
    best: 'O(n log n)',
    space: 'O(1)',
    stable: false,
    note: '原地排序，代码极短；打破了 O(n²) 魔咒的第一个高效排序',
  },
  javaCode: shellJavaCode,
  code: { java: shellJavaCode, python: shellPythonCode, go: shellGoCode },
  langLines: {
    python: { 1: 1, 4: 4, 7: 7, 9: 8, 10: 9, 13: 11, 16: 12 },
    go: { 1: 1, 4: 4, 7: 6, 9: 7, 10: 8, 13: 11, 16: 14 },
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
      desc: `准备对 ${n} 个元素进行希尔排序`,
      line: 1,
      comparisons,
      swaps,
    }));

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      frames.push(makeFrame(arr, {
        action: 'info',
        badge: `gap=${gap}`,
        desc: `当前步长 gap = ${gap}：相隔 ${gap} 格的元素归为同一组做插入排序`,
        line: 4,
        aux: { type: 'shell', gap, groupIndices: [] },
        comparisons,
        swaps,
      }));

      for (let i = gap; i < n; i++) {
        const key = arr[i];
        let j = i;
        const groupIndices = [];
        for (let k = i % gap; k < n; k += gap) groupIndices.push(k);

        frames.push(makeFrame(arr, {
          action: 'pivot',
          badge: '取元素',
          desc: `gap=${gap}，取出同组元素 arr[${i}] = ${key}`,
          line: 7,
          pivot: [i],
          group: groupIndices.filter((k) => k !== i),
          pointers: { [i]: `key=${key}` },
          aux: { type: 'shell', gap, groupIndices },
          comparisons,
          swaps,
        }));

        while (j >= gap) {
          comparisons++;
          const greater = arr[j - gap] > key;
          frames.push(makeFrame(arr, {
            action: 'compare',
            badge: '同组比较',
            desc: `比较同组 arr[${j - gap}]=${arr[j - gap]} 与 key=${key}：${greater ? '更大，向后跨 gap 格移动' : '不大于 key，停止前移'}`,
            line: 9,
            comparing: [j - gap, j],
            group: groupIndices.filter((k) => k !== j - gap && k !== j),
            pointers: { [j - gap]: 'j-gap', [j]: 'j' },
            aux: { type: 'shell', gap, groupIndices },
            comparisons,
            swaps,
          }));

          if (!greater) break;

          arr[j] = arr[j - gap];
          swaps++;
          frames.push(makeFrame(arr, {
            action: 'overwrite',
            badge: '跨步移动',
            desc: `将 ${arr[j]} 从位置 ${j - gap} 跨步移动到位置 ${j}`,
            line: 10,
            swapping: [j],
            group: groupIndices.filter((k) => k !== j),
            pointers: { [j - gap]: '空位', [j]: '移动' },
            aux: { type: 'shell', gap, groupIndices },
            comparisons,
            swaps,
          }));
          j -= gap;
        }

        arr[j] = key;
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'info',
          badge: '落位',
          desc: `将 key = ${key} 放回位置 ${j}`,
          line: 13,
          active: [j],
          group: groupIndices.filter((k) => k !== j),
          pointers: { [j]: '放入' },
          aux: { type: 'shell', gap, groupIndices },
          comparisons,
          swaps,
        }));
      }
    }

    frames.push(makeFrame(arr, {
      action: 'done',
      badge: '完成',
      desc: `希尔排序完成！共比较 ${comparisons} 次，移动 ${swaps} 次`,
      line: 16,
      sorted: rangeIdx(0, n - 1),
      comparisons,
      swaps,
    }));

    return frames;
  },
};

// ============================================================
// 5. 归并排序 (Merge Sort)
// ============================================================
const mergeJavaCode = [
  'void mergeSort(int[] arr, int l, int r) {',
  '    if (l >= r) return; // 拆到单个元素自然有序',
  '    int m = l + (r - l) / 2;',
  '    mergeSort(arr, l, m);     // 排左半边',
  '    mergeSort(arr, m + 1, r); // 排右半边',
  '    merge(arr, l, m, r);      // 合并两个有序半区',
  '}',
  'void merge(int[] arr, int l, int m, int r) {',
  '    int[] temp = new int[r - l + 1];',
  '    int i = l, j = m + 1, k = 0;',
  '    while (i <= m && j <= r) {',
  '        temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];',
  '    }',
  '    while (i <= m) temp[k++] = arr[i++];',
  '    while (j <= r) temp[k++] = arr[j++];',
  '    for (int p = 0; p < temp.length; p++) arr[l + p] = temp[p];',
  '}',
].join('\n');

const mergePythonCode = [
  'def merge_sort(arr, l, r):',
  '    if l >= r: return  # 拆到单个元素自然有序',
  '    m = (l + r) // 2',
  '    merge_sort(arr, l, m)      # 排左半边',
  '    merge_sort(arr, m + 1, r)  # 排右半边',
  '    merge(arr, l, m, r)        # 合并两个有序半区',
  '',
  'def merge(arr, l, m, r):',
  '    temp = []',
  '    i, j = l, m + 1',
  '    while i <= m and j <= r:',
  '        if arr[i] <= arr[j]: temp.append(arr[i]); i += 1',
  '        else: temp.append(arr[j]); j += 1',
  '    temp.extend(arr[i:m + 1])',
  '    temp.extend(arr[j:r + 1])',
  '    arr[l:r + 1] = temp',
].join('\n');

const mergeGoCode = [
  'func mergeSort(arr []int, l, r int) {',
  '    if l >= r { return }',
  '    m := l + (r-l)/2',
  '    mergeSort(arr, l, m)',
  '    mergeSort(arr, m+1, r)',
  '    merge(arr, l, m, r)',
  '}',
  'func merge(arr []int, l, m, r int) {',
  '    temp := make([]int, 0, r-l+1)',
  '    i, j := l, m+1',
  '    for i <= m && j <= r {',
  '        if arr[i] <= arr[j] { temp = append(temp, arr[i]); i++',
  '        } else { temp = append(temp, arr[j]); j++ }',
  '    }',
  '    for ; i <= m; i++ { temp = append(temp, arr[i]) }',
  '    for ; j <= r; j++ { temp = append(temp, arr[j]) }',
  '    copy(arr[l:r+1], temp)',
  '}',
].join('\n');

export const mergeSortAlgo = {
  id: 'merge',
  name: '归并排序',
  enName: 'Merge Sort',
  category: 'sort',
  subCategory: '高效比较排序',
  viewType: 'bars',
  defaultData: [38, 27, 43, 15, 9, 62, 21, 50],
  analogy: '🧩 像把一副乱牌对半撕开、一直拆到单张牌，然后两两按从小到大像“拉拉链”一样合并成越来越长的有序牌堆。',
  steps: [
    '分（Divide）：不断从中间把数组一分为二，直到每段只剩 1 个元素',
    '治（Conquer）：用双指针 i、j 比较左右两段头部，较小者写入临时数组 temp[]',
    '合（Combine）：把排好序的 temp[] 整段拷贝回原数组对应区间',
  ],
  complexity: {
    avg: 'O(n log n)',
    worst: 'O(n log n)',
    best: 'O(n log n)',
    space: 'O(n)',
    stable: true,
    note: '时间复杂度极其稳定，且天然稳定；Java 对象数组排序与外部排序首选思路',
  },
  javaCode: mergeJavaCode,
  code: { java: mergeJavaCode, python: mergePythonCode, go: mergeGoCode },
  langLines: {
    python: { 1: 1, 7: 6, 9: 9, 12: 12, 14: 14, 15: 15, 16: 16 },
    go: { 1: 1, 7: 7, 9: 9, 12: 12, 14: 15, 15: 16, 16: 17 },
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
      desc: `准备对 ${n} 个元素进行归并排序（分治 + 合并）`,
      line: 1,
      comparisons,
      swaps,
    }));

    function sort(l, r) {
      if (l >= r) return;
      const m = l + Math.floor((r - l) / 2);
      sort(l, m);
      sort(m + 1, r);
      merge(l, m, r);
    }

    function merge(l, m, r) {
      const len = r - l + 1;
      const temp = new Array(len).fill(null);
      let i = l;
      let j = m + 1;
      let k = 0;

      frames.push(makeFrame(arr, {
        action: 'info',
        badge: '开始合并',
        desc: `合并左有序段 [${l}..${m}] 与右有序段 [${m + 1}..${r}]`,
        line: 9,
        group: rangeIdx(l, r),
        range: [l, r],
        pointers: { [l]: 'L', [m]: 'M', [r]: 'R' },
        aux: { type: 'merge', temp: [...temp], range: [l, m, r], writeIdx: -1 },
        comparisons,
        swaps,
      }));

      while (i <= m && j <= r) {
        comparisons++;
        const takeLeft = arr[i] <= arr[j];
        frames.push(makeFrame(arr, {
          action: 'compare',
          badge: '双指针比较',
          desc: `比较左段 arr[${i}]=${arr[i]} 与右段 arr[${j}]=${arr[j]}，选较小的 ${takeLeft ? arr[i] : arr[j]} 放入 temp[${k}]`,
          line: 12,
          comparing: [i, j],
          group: rangeIdx(l, r).filter((x) => x !== i && x !== j),
          range: [l, r],
          pointers: { [i]: 'i', [j]: 'j' },
          aux: { type: 'merge', temp: [...temp], range: [l, m, r], writeIdx: -1 },
          comparisons,
          swaps,
        }));

        if (takeLeft) {
          temp[k] = arr[i++];
        } else {
          temp[k] = arr[j++];
        }
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'bucket',
          badge: '写入 temp',
          desc: `将 ${temp[k]} 写入临时数组 temp[${k}]`,
          line: 12,
          group: rangeIdx(l, r),
          range: [l, r],
          aux: { type: 'merge', temp: [...temp], range: [l, m, r], writeIdx: k },
          comparisons,
          swaps,
        }));
        k++;
      }

      while (i <= m) {
        temp[k] = arr[i++];
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'bucket',
          badge: '收尾左段',
          desc: `右段已空，将左段剩余元素 ${temp[k]} 写入 temp[${k}]`,
          line: 14,
          group: rangeIdx(l, r),
          range: [l, r],
          aux: { type: 'merge', temp: [...temp], range: [l, m, r], writeIdx: k },
          comparisons,
          swaps,
        }));
        k++;
      }

      while (j <= r) {
        temp[k] = arr[j++];
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'bucket',
          badge: '收尾右段',
          desc: `左段已空，将右段剩余元素 ${temp[k]} 写入 temp[${k}]`,
          line: 15,
          group: rangeIdx(l, r),
          range: [l, r],
          aux: { type: 'merge', temp: [...temp], range: [l, m, r], writeIdx: k },
          comparisons,
          swaps,
        }));
        k++;
      }

      for (let p = 0; p < len; p++) {
        arr[l + p] = temp[p];
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'overwrite',
          badge: '拷回原数组',
          desc: `把 temp[${p}] = ${temp[p]} 拷回原数组 arr[${l + p}]`,
          line: 16,
          swapping: [l + p],
          sorted: rangeIdx(l, l + p - 1),
          range: [l, r],
          pointers: { [l + p]: '拷回' },
          aux: { type: 'merge', temp: [...temp], range: [l, m, r], writeIdx: p },
          comparisons,
          swaps,
        }));
      }
    }

    if (n > 1) sort(0, n - 1);

    frames.push(makeFrame(arr, {
      action: 'done',
      badge: '完成',
      desc: `归并排序完成！共比较 ${comparisons} 次，写入/拷贝 ${swaps} 次`,
      line: 7,
      sorted: rangeIdx(0, n - 1),
      comparisons,
      swaps,
    }));

    return frames;
  },
};

// ============================================================
// 6. 快速排序 (Quick Sort - Lomuto 分区，最清晰直观)
// ============================================================
const quickJavaCode = [
  'void quickSort(int[] arr, int low, int high) {',
  '    if (low >= high) return;',
  '    int p = partition(arr, low, high); // 分区并返回基准最终位置',
  '    quickSort(arr, low, p - 1);        // 递归排左侧小队',
  '    quickSort(arr, p + 1, high);       // 递归排右侧大队',
  '}',
  'int partition(int[] arr, int low, int high) {',
  '    int pivot = arr[high]; // 选区间末尾元素作为基准值',
  '    int i = low;           // i 指向“小于基准区”的下一个空位',
  '    for (int j = low; j < high; j++) {',
  '        if (arr[j] <= pivot) {',
  '            swap(arr, i, j);',
  '            i++;',
  '        }',
  '    }',
  '    swap(arr, i, high);    // 把基准放到左右两队分界处',
  '    return i;',
  '}',
].join('\n');

const quickPythonCode = [
  'def quick_sort(arr, low, high):',
  '    if low >= high: return',
  '    p = partition(arr, low, high)  # 分区并返回基准最终位置',
  '    quick_sort(arr, low, p - 1)    # 递归排左侧小队',
  '    quick_sort(arr, p + 1, high)   # 递归排右侧大队',
  '',
  'def partition(arr, low, high):',
  '    pivot, i = arr[high], low      # 选末尾元素作为基准',
  '    for j in range(low, high):',
  '        if arr[j] <= pivot:',
  '            arr[i], arr[j] = arr[j], arr[i]',
  '            i += 1',
  '    arr[i], arr[high] = arr[high], arr[i]  # 基准归位',
  '    return i',
].join('\n');

const quickGoCode = [
  'func quickSort(arr []int, low, high int) {',
  '    if low >= high { return }',
  '    p := partition(arr, low, high)',
  '    quickSort(arr, low, p-1)',
  '    quickSort(arr, p+1, high)',
  '}',
  'func partition(arr []int, low, high int) int {',
  '    pivot, i := arr[high], low // 选末尾元素作为基准',
  '    for j := low; j < high; j++ {',
  '        if arr[j] <= pivot {',
  '            arr[i], arr[j] = arr[j], arr[i]',
  '            i++',
  '        }',
  '    }',
  '    arr[i], arr[high] = arr[high], arr[i] // 基准归位',
  '    return i',
  '}',
].join('\n');

export const quickSortAlgo = {
  id: 'quick',
  name: '快速排序',
  enName: 'Quick Sort',
  category: 'sort',
  subCategory: '高效比较排序',
  viewType: 'bars',
  defaultData: [38, 27, 43, 15, 9, 62, 21, 50],
  analogy: '🚩 像军训按身高分队：随便挑一个人当“基准标杆”（pivot），比他矮的站左边，比他高的站右边，标杆站定后，左右两队再各自重复！',
  steps: [
    '选区间最右元素作为基准值 pivot，画一条水平基准线',
    '指针 j 从左往右扫，遇到 ≤ pivot 的数就换到左侧位置 i',
    '扫完后把 pivot 换到分界点 i（此时 pivot 彻底就位），递归排左右两段',
  ],
  complexity: {
    avg: 'O(n log n)',
    worst: 'O(n²)',
    best: 'O(n log n)',
    space: 'O(log n)',
    stable: false,
    note: '工程实践中平均速度最快的原地比较排序，缓存局部性极佳',
  },
  javaCode: quickJavaCode,
  code: { java: quickJavaCode, python: quickPythonCode, go: quickGoCode },
  langLines: {
    python: { 1: 1, 2: 2, 6: 5, 8: 8, 11: 10, 12: 11, 16: 13, 17: 14 },
    go: { 1: 1, 2: 2, 6: 6, 8: 8, 11: 10, 12: 11, 16: 15, 17: 16 },
  },
  generateFrames(input) {
    const arr = [...input];
    const n = arr.length;
    const frames = [];
    const fixedSet = new Set();
    let comparisons = 0;
    let swaps = 0;

    const getSorted = () => Array.from(fixedSet).sort((a, b) => a - b);

    frames.push(makeFrame(arr, {
      action: 'info',
      badge: '开始',
      desc: `准备对 ${n} 个元素进行快速排序`,
      line: 1,
      comparisons,
      swaps,
    }));

    function quickSort(low, high) {
      if (low > high) return;
      if (low === high) {
        fixedSet.add(low);
        frames.push(makeFrame(arr, {
          action: 'sorted',
          badge: '单元素就位',
          desc: `子区间 [${low}..${high}] 仅剩 1 个元素 ${arr[low]}，直接就位`,
          line: 2,
          sorted: getSorted(),
          comparisons,
          swaps,
        }));
        return;
      }

      const p = partition(low, high);
      fixedSet.add(p);
      frames.push(makeFrame(arr, {
        action: 'sorted',
        badge: '基准就位',
        desc: `基准 ${arr[p]} 已落在最终位置 ${p}！左侧均 ≤ ${arr[p]}，右侧均 > ${arr[p]}`,
        line: 17,
        sorted: getSorted(),
        range: [low, high],
        pointers: { [p]: '就位' },
        comparisons,
        swaps,
      }));

      quickSort(low, p - 1);
      quickSort(p + 1, high);
    }

    function partition(low, high) {
      const pivot = arr[high];
      let i = low;

      frames.push(makeFrame(arr, {
        action: 'pivot',
        badge: '选基准',
        desc: `处理区间 [${low}..${high}]：选末尾 arr[${high}] = ${pivot} 作为基准值 pivot`,
        line: 8,
        pivot: [high],
        sorted: getSorted(),
        range: [low, high],
        pivotValue: pivot,
        pointers: { [i]: 'i', [high]: 'pivot' },
        comparisons,
        swaps,
      }));

      for (let j = low; j < high; j++) {
        comparisons++;
        const le = arr[j] <= pivot;
        const ptrs = { [high]: 'pivot', [i]: i === j ? 'i/j' : 'i' };
        if (i !== j) ptrs[j] = 'j';

        frames.push(makeFrame(arr, {
          action: 'compare',
          badge: '比较基准',
          desc: `比较 arr[${j}]=${arr[j]} 与 pivot=${pivot}：${le ? '≤ 基准，换入左侧小队' : '> 基准，留在右侧'}`,
          line: 11,
          comparing: [j],
          pivot: [high],
          group: rangeIdx(low, i - 1),
          sorted: getSorted(),
          range: [low, high],
          pivotValue: pivot,
          pointers: ptrs,
          comparisons,
          swaps,
        }));

        if (le) {
          if (i !== j) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swaps++;
            frames.push(makeFrame(arr, {
              action: 'swap',
              badge: '换入左侧',
              desc: `交换 arr[${i}] 和 arr[${j}]，把 ${arr[i]} 归入左侧小队，i 右移`,
              line: 12,
              swapping: [i, j],
              pivot: [high],
              sorted: getSorted(),
              range: [low, high],
              pivotValue: pivot,
              pointers: { [i]: 'i', [j]: 'j', [high]: 'pivot' },
              comparisons,
              swaps,
            }));
          }
          i++;
        }
      }

      if (i !== high) {
        [arr[i], arr[high]] = [arr[high], arr[i]];
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'swap',
          badge: '基准归位',
          desc: `将基准 ${arr[i]} 交换到左右分界点 i = ${i}`,
          line: 16,
          swapping: [i, high],
          sorted: getSorted(),
          range: [low, high],
          pivotValue: pivot,
          pointers: { [i]: 'pivot', [high]: '原i' },
          comparisons,
          swaps,
        }));
      }

      return i;
    }

    if (n > 0) quickSort(0, n - 1);

    frames.push(makeFrame(arr, {
      action: 'done',
      badge: '完成',
      desc: `快速排序完成！共比较 ${comparisons} 次，交换 ${swaps} 次`,
      line: 6,
      sorted: rangeIdx(0, n - 1),
      comparisons,
      swaps,
    }));

    return frames;
  },
};

// ============================================================
// 7. 堆排序 (Heap Sort)
// ============================================================
const heapJavaCode = [
  'void heapSort(int[] arr) {',
  '    int n = arr.length;',
  '    // 1. 从最后一个非叶子节点开始，自底向上建大顶堆',
  '    for (int i = n / 2 - 1; i >= 0; i--) {',
  '        siftDown(arr, n, i);',
  '    }',
  '    // 2. 反复把堆顶最大值换到末尾，并缩小堆重新下沉',
  '    for (int end = n - 1; end > 0; end--) {',
  '        swap(arr, 0, end);',
  '        siftDown(arr, end, 0);',
  '    }',
  '}',
  'void siftDown(int[] arr, int size, int i) {',
  '    while (true) {',
  '        int largest = i, l = 2 * i + 1, r = 2 * i + 2;',
  '        if (l < size && arr[l] > arr[largest]) largest = l;',
  '        if (r < size && arr[r] > arr[largest]) largest = r;',
  '        if (largest == i) break;',
  '        swap(arr, i, largest);',
  '        i = largest;',
  '    }',
  '}',
].join('\n');

const heapPythonCode = [
  'def heap_sort(arr):',
  '    n = len(arr)',
  '    # 1. 自底向上建大顶堆',
  '    for i in range(n // 2 - 1, -1, -1):',
  '        sift_down(arr, n, i)',
  '    # 2. 反复把堆顶最大值换到末尾并缩小堆',
  '    for end in range(n - 1, 0, -1):',
  '        arr[0], arr[end] = arr[end], arr[0]',
  '        sift_down(arr, end, 0)',
  '',
  'def sift_down(arr, size, i):',
  '    while True:',
  '        largest, l, r = i, 2 * i + 1, 2 * i + 2',
  '        if l < size and arr[l] > arr[largest]: largest = l',
  '        if r < size and arr[r] > arr[largest]: largest = r',
  '        if largest == i: break',
  '        arr[i], arr[largest] = arr[largest], arr[i]',
  '        i = largest',
].join('\n');

const heapGoCode = [
  'func heapSort(arr []int) {',
  '    n := len(arr)',
  '    // 1. 自底向上建大顶堆',
  '    for i := n/2 - 1; i >= 0; i-- {',
  '        siftDown(arr, n, i)',
  '    }',
  '    // 2. 反复把堆顶最大值换到末尾并缩小堆',
  '    for end := n - 1; end > 0; end-- {',
  '        arr[0], arr[end] = arr[end], arr[0]',
  '        siftDown(arr, end, 0)',
  '    }',
  '}',
  'func siftDown(arr []int, size, i int) {',
  '    for {',
  '        largest, l, r := i, 2*i+1, 2*i+2',
  '        if l < size && arr[l] > arr[largest] { largest = l }',
  '        if r < size && arr[r] > arr[largest] { largest = r }',
  '        if largest == i { break }',
  '        arr[i], arr[largest] = arr[largest], arr[i]',
  '        i = largest',
  '    }',
  '}',
].join('\n');

export const heapSortAlgo = {
  id: 'heap',
  name: '堆排序',
  enName: 'Heap Sort',
  category: 'sort',
  subCategory: '高效比较排序',
  viewType: 'bars',
  defaultData: [38, 27, 43, 15, 9, 62, 21, 50],
  analogy: '🏆 像淘汰擂台赛：先把所有人组织成一棵“大顶堆”树（爹永远比娃大），每次请出堆顶冠军站到数组末尾，再让新顶下沉重选冠军！',
  steps: [
    '把数组想象成完全二叉树：节点 i 的左娃是 2i+1，右娃是 2i+2',
    '自底向上执行下沉（siftDown），建成大顶堆，最大值自动坐上堆顶 0',
    '把堆顶 0 和末尾交换（冠军就位），堆大小减 1，重新下沉恢复大顶堆',
  ],
  complexity: {
    avg: 'O(n log n)',
    worst: 'O(n log n)',
    best: 'O(n log n)',
    space: 'O(1)',
    stable: false,
    note: '最坏情况也是 O(n log n) 且原地 O(1) 空间；适合内存受限或 Top-K 问题',
  },
  javaCode: heapJavaCode,
  code: { java: heapJavaCode, python: heapPythonCode, go: heapGoCode },
  langLines: {
    python: { 4: 4, 8: 7, 9: 8, 12: 9, 16: 14, 19: 17 },
    go: { 4: 4, 8: 8, 9: 9, 12: 12, 16: 16, 19: 19 },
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
      badge: '建堆开始',
      desc: `将 ${n} 个元素视为完全二叉树，准备自底向上构建大顶堆`,
      line: 4,
      aux: { type: 'heap', heapSize: n, comparing: [], swapping: [] },
      comparisons,
      swaps,
    }));

    function siftDown(size, startIdx, phaseLabel) {
      let i = startIdx;
      while (true) {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        const children = [];
        if (l < size) children.push(l);
        if (r < size) children.push(r);

        if (children.length === 0) break;

        if (l < size) {
          comparisons++;
          if (arr[l] > arr[largest]) largest = l;
        }
        if (r < size) {
          comparisons++;
          if (arr[r] > arr[largest]) largest = r;
        }

        frames.push(makeFrame(arr, {
          action: 'compare',
          badge: phaseLabel,
          desc: `节点 [${i}]=${arr[i]} 与子节点比较：${largest === i ? '已是最大，满足大顶堆' : `子节点 [${largest}]=${arr[largest]} 更大，准备交换下沉`}`,
          line: 16,
          comparing: [i, ...children],
          pivot: [largest],
          sorted: [...sorted],
          pointers: { [i]: '父', [largest]: largest === i ? '最大' : '大娃' },
          aux: { type: 'heap', heapSize: size, comparing: [i, ...children], swapping: [] },
          comparisons,
          swaps,
        }));

        if (largest === i) break;

        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        swaps++;
        frames.push(makeFrame(arr, {
          action: 'swap',
          badge: '下沉交换',
          desc: `交换 [${i}] 与 [${largest}]，较大值 ${arr[i]} 上浮，${arr[largest]} 继续下沉`,
          line: 19,
          swapping: [i, largest],
          sorted: [...sorted],
          pointers: { [i]: '上浮', [largest]: '下沉' },
          aux: { type: 'heap', heapSize: size, comparing: [], swapping: [i, largest] },
          comparisons,
          swaps,
        }));
        i = largest;
      }
    }

    // 1. 建大顶堆
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      siftDown(n, i, '建堆下沉');
    }

    if (n > 1) {
      frames.push(makeFrame(arr, {
        action: 'heap',
        badge: '大顶堆就绪',
        desc: `大顶堆构建完成！堆顶 arr[0] = ${arr[0]} 是当前最大值`,
        line: 8,
        pivot: [0],
        pointers: { 0: '堆顶最大' },
        aux: { type: 'heap', heapSize: n, comparing: [], swapping: [] },
        comparisons,
        swaps,
      }));
    }

    // 2. 逐个弹出堆顶
    for (let end = n - 1; end > 0; end--) {
      [arr[0], arr[end]] = [arr[end], arr[0]];
      swaps++;
      sorted = rangeIdx(end, n - 1);

      frames.push(makeFrame(arr, {
        action: 'swap',
        badge: '冠军就位',
        desc: `将堆顶最大值 ${arr[end]} 换到末尾位置 ${end}，堆大小缩为 ${end}`,
        line: 9,
        swapping: [0, end],
        sorted: rangeIdx(end + 1, n - 1),
        pointers: { 0: '新顶', [end]: '就位' },
        aux: { type: 'heap', heapSize: end, comparing: [], swapping: [0, end] },
        comparisons,
        swaps,
      }));

      siftDown(end, 0, '恢复堆');
    }

    frames.push(makeFrame(arr, {
      action: 'done',
      badge: '完成',
      desc: `堆排序完成！共比较 ${comparisons} 次，交换 ${swaps} 次`,
      line: 12,
      sorted: rangeIdx(0, n - 1),
      aux: { type: 'heap', heapSize: 0, comparing: [], swapping: [] },
      comparisons,
      swaps,
    }));

    return frames;
  },
};
