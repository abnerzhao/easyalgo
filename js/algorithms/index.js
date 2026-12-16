import { bubbleSortAlgo, selectionSortAlgo, insertionSortAlgo } from './basic.js?v=10';
import { shellSortAlgo, mergeSortAlgo, quickSortAlgo, heapSortAlgo } from './efficient.js?v=10';
import { countingSortAlgo, radixSortAlgo } from './linear.js?v=10';
import { binarySearchAlgo, rotatedSearchAlgo, bfsMazeAlgo, dfsIslandsAlgo } from './search.js?v=10';
import { fastPowAlgo, quickSelectAlgo, maxSubarrayAlgo } from './divideConquer.js?v=10';
import { permutationsAlgo, subsetsAlgo, combinationSumAlgo, nQueensAlgo } from './backtrack.js?v=10';
import { climbingStairsAlgo, houseRobberAlgo, coinChangeAlgo, knapsack01Algo, lisDpAlgo, editDistanceAlgo } from './dp.js?v=10';
import { jumpGameAlgo, assignCookiesAlgo, buySellStockAlgo, intervalScheduleAlgo } from './greedy.js?v=10';
import { bigOGrowthAlgo } from './complexity.js?v=10';
import {
  moveZeroesAlgo,
  containerWaterAlgo,
  longestSubstringAlgo,
  threeSumAlgo,
  dynamicArrayAlgo,
  prefixSumAlgo,
  mergeIntervalsAlgo,
  kmpSearchAlgo,
} from './arrayString.js?v=10';
import { reverseListAlgo, linkedListCycleAlgo, mergeTwoListsAlgo, lruCacheAlgo, skipListAlgo } from './linkedList.js?v=12';
import { validParenthesesAlgo, queueByStacksAlgo, dailyTemperaturesAlgo, slidingWindowMaxAlgo } from './stackQueue.js?v=10';
import { twoSumAlgo, groupAnagramsAlgo, longestConsecutiveAlgo, hashCollisionAlgo, bloomFilterAlgo } from './hash.js?v=10';
import { levelOrderAlgo, invertTreeAlgo, maxDepthAlgo, bstSearchAlgo, lcaTreeAlgo, triePrefixAlgo, redBlackTreeAlgo, bPlusTreeAlgo } from './binaryTree.js?v=12';
import { topKHeapAlgo, medianStreamAlgo } from './heapPQ.js?v=10';
import { topologicalSortAlgo, dijkstraAlgo, unionFindAlgo } from './graph.js?v=10';
import { singleNumberAlgo, hammingWeightAlgo } from './bitOps.js?v=10';
import { CONCEPT_GUIDES } from './concepts.js?v=12';

export const SECTIONS = [
  { id: 'intro', label: '入门与基础' },
  { id: 'ds', label: '数据结构' },
  { id: 'algo', label: '经典算法' },
];

export const CATEGORIES = [
  { id: 'complexity', section: 'intro', label: '复杂度分析' },
  { id: 'array', section: 'ds', label: '数组与字符串' },
  { id: 'linked-list', section: 'ds', label: '链表' },
  { id: 'stack-queue', section: 'ds', label: '栈与队列' },
  { id: 'hash', section: 'ds', label: '哈希表' },
  { id: 'tree', section: 'ds', label: '树' },
  { id: 'heap-pq', section: 'ds', label: '堆与优先队列' },
  { id: 'graph', section: 'ds', label: '图算法' },
  { id: 'sort', section: 'algo', label: '排序算法' },
  { id: 'search', section: 'algo', label: '搜索算法' },
  { id: 'divide', section: 'algo', label: '分治算法' },
  { id: 'backtrack', section: 'algo', label: '回溯算法' },
  { id: 'dp', section: 'algo', label: '动态规划' },
  { id: 'greedy', section: 'algo', label: '贪心算法' },
  { id: 'bit-ops', section: 'algo', label: '位运算' },
];

export const SORT_ALGORITHMS = [
  bubbleSortAlgo,
  selectionSortAlgo,
  insertionSortAlgo,
  shellSortAlgo,
  mergeSortAlgo,
  quickSortAlgo,
  heapSortAlgo,
  countingSortAlgo,
  radixSortAlgo,
];

export const ANIMATED_ALGORITHMS = [
  bigOGrowthAlgo,
  dynamicArrayAlgo,
  moveZeroesAlgo,
  containerWaterAlgo,
  longestSubstringAlgo,
  threeSumAlgo,
  prefixSumAlgo,
  mergeIntervalsAlgo,
  kmpSearchAlgo,
  reverseListAlgo,
  linkedListCycleAlgo,
  mergeTwoListsAlgo,
  lruCacheAlgo,
  skipListAlgo,
  validParenthesesAlgo,
  queueByStacksAlgo,
  dailyTemperaturesAlgo,
  slidingWindowMaxAlgo,
  twoSumAlgo,
  groupAnagramsAlgo,
  longestConsecutiveAlgo,
  hashCollisionAlgo,
  bloomFilterAlgo,
  levelOrderAlgo,
  invertTreeAlgo,
  maxDepthAlgo,
  bstSearchAlgo,
  lcaTreeAlgo,
  triePrefixAlgo,
  redBlackTreeAlgo,
  bPlusTreeAlgo,
  topKHeapAlgo,
  medianStreamAlgo,
  topologicalSortAlgo,
  dijkstraAlgo,
  unionFindAlgo,
  ...SORT_ALGORITHMS,
  binarySearchAlgo,
  rotatedSearchAlgo,
  bfsMazeAlgo,
  dfsIslandsAlgo,
  fastPowAlgo,
  quickSelectAlgo,
  maxSubarrayAlgo,
  permutationsAlgo,
  subsetsAlgo,
  combinationSumAlgo,
  nQueensAlgo,
  climbingStairsAlgo,
  houseRobberAlgo,
  coinChangeAlgo,
  knapsack01Algo,
  lisDpAlgo,
  editDistanceAlgo,
  jumpGameAlgo,
  assignCookiesAlgo,
  buySellStockAlgo,
  intervalScheduleAlgo,
  singleNumberAlgo,
  hammingWeightAlgo,
];

export { CONCEPT_GUIDES };

export const ALL_ITEMS = [
  ...CONCEPT_GUIDES,
  ...ANIMATED_ALGORITHMS,
];

export const ALGO_MAP = Object.fromEntries(
  ALL_ITEMS.map((item) => [item.id, item])
);

export function resolveCodeLine(algo, frame, lang = 'java') {
  if (!frame) return 1;
  if (frame.step && algo.lineMap && algo.lineMap[frame.step]) {
    return algo.lineMap[frame.step][lang] || algo.lineMap[frame.step].java || 1;
  }
  const javaLine = frame.line || 1;
  if (lang === 'java') return javaLine;
  const map = algo.langLines && algo.langLines[lang];
  if (map && map[javaLine]) return map[javaLine];
  const totalLines = (algo.code?.[lang] || '').split('\n').length;
  return Math.min(javaLine, Math.max(1, totalLines));
}
