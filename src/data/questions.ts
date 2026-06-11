import type { Question } from '../types'

export const QUESTIONS: Question[] = [
  {
    id: '01', slug: 'longest-subarray-sum-k',
    title: 'Longest Subarray with Sum = K',
    difficulty: 'medium', topic: 'Sliding Window',
    tags: ['array', 'sliding-window', 'hashmap', 'prefix-sum'],
    desc: 'Given an array of non-negative integers and a target k, find the length of the longest contiguous subarray whose elements sum to exactly k.',
    approaches: [
      {
        name: 'Brute Force', dot: 'dot-brute', tcClass: 'red', scClass: 'green', tc: 'O(n³)', sc: 'O(1)',
        idea: 'Generate <strong>every possible subarray</strong> with two outer loops (i, j). For each pair, use a third inner loop to compute the sum. If sum equals k, update maxLen. Conceptually simple but cubic.',
        code: `<span class="kw">public static int</span> <span class="fn">subArraySum</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> k) {\n    <span class="tp">int</span> <span class="vr">maxLen</span> = 0;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 0; i &lt; arr.length; i++) {\n        <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">j</span> = i; j &lt; arr.length; j++) {\n            <span class="tp">int</span> <span class="vr">sum</span> = 0;\n            <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">m</span> = i; m &lt;= j; m++)\n                sum += arr[m];\n            <span class="kw">if</span> (sum == k)\n                maxLen = Math.<span class="fn">max</span>(maxLen, j - i + 1);\n        }\n    }\n    <span class="kw">return</span> maxLen;\n}`,
        viz: 'sliding', defaultArr: [1, 2, 3, 1, 1, 1, 1, 1, 3, 3], defaultK: 7,
      },
      {
        name: 'Better — HashMap', dot: 'dot-better', tcClass: 'amber', scClass: 'red', tc: 'O(n)', sc: 'O(n)',
        idea: 'Store <strong>prefix sums</strong> in a HashMap. At each index i the current prefix sum is <code>sum</code>. If <code>sum − k</code> was seen before at index j, the subarray <code>[j+1..i]</code> has sum exactly k. O(n) time, O(n) extra space.',
        code: `<span class="kw">public static int</span> <span class="fn">subArraySum</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> k) {\n    HashMap&lt;<span class="tp">Integer</span>, <span class="tp">Integer</span>&gt; <span class="vr">map</span> = <span class="kw">new</span> HashMap&lt;&gt;();\n    <span class="tp">int</span> <span class="vr">sum</span> = 0, <span class="vr">maxLen</span> = 0;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 0; i &lt; arr.length; i++) {\n        sum += arr[i];\n        <span class="kw">if</span> (sum == k) maxLen = i + 1;\n        <span class="tp">int</span> <span class="vr">rem</span> = sum - k;\n        <span class="kw">if</span> (map.<span class="fn">containsKey</span>(rem))\n            maxLen = Math.<span class="fn">max</span>(maxLen, i - map.<span class="fn">get</span>(rem));\n        <span class="kw">if</span> (!map.<span class="fn">containsKey</span>(sum))\n            map.<span class="fn">put</span>(sum, i);\n    }\n    <span class="kw">return</span> maxLen;\n}`,
        viz: 'hashmap', defaultArr: [10, 5, 2, 7, 1, 9], defaultK: 15,
      },
      {
        name: 'Optimal — Sliding Window', dot: 'dot-optimal', tcClass: 'green', scClass: 'green', tc: 'O(n)', sc: 'O(1)',
        idea: 'Use <strong>two pointers</strong> (left, right) forming a variable window. Expand right; shrink left when sum exceeds k. Non-negative values guarantee the window sum is monotone — no HashMap needed. O(n) time, <strong>O(1) space</strong>.',
        code: `<span class="kw">public static int</span> <span class="fn">subArraySum</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> k) {\n    <span class="tp">int</span> <span class="vr">sum</span> = arr[0], <span class="vr">left</span> = 0, <span class="vr">right</span> = 0, <span class="vr">maxLen</span> = 0;\n    <span class="kw">while</span> (right &lt; arr.length) {\n        <span class="kw">while</span> (left &lt;= right &amp;&amp; sum &gt; k)\n            sum -= arr[left++];\n        <span class="kw">if</span> (sum == k)\n            maxLen = Math.<span class="fn">max</span>(maxLen, right - left + 1);\n        right++;\n        <span class="kw">if</span> (right &lt; arr.length) sum += arr[right];\n    }\n    <span class="kw">return</span> maxLen;\n}`,
        viz: 'sliding', defaultArr: [1, 2, 3, 1, 1, 1, 1, 1, 3, 3], defaultK: 7,
      },
    ],
  },
  {
    id: '02', slug: 'max-sum-subarray-k',
    title: 'Max Sum Subarray of Size K',
    difficulty: 'easy', topic: 'Sliding Window',
    tags: ['array', 'sliding-window', 'fixed-window'],
    desc: 'Given an array of integers and a number k, find the maximum sum of any contiguous subarray of size exactly k.',
    approaches: [
      {
        name: 'Brute Force', dot: 'dot-brute', tcClass: 'red', scClass: 'green', tc: 'O(n·k)', sc: 'O(1)',
        idea: 'For each valid starting index i, run an inner loop to sum the next k elements. Track the maximum. O(n·k) — degrades badly for large k.',
        code: `<span class="kw">public static int</span> <span class="fn">maxSum</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> k) {\n    <span class="tp">int</span> <span class="vr">max</span> = Integer.MIN_VALUE;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 0; i &lt;= arr.length - k; i++) {\n        <span class="tp">int</span> <span class="vr">s</span> = 0;\n        <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">j</span> = i; j &lt; i + k; j++) s += arr[j];\n        max = Math.<span class="fn">max</span>(max, s);\n    }\n    <span class="kw">return</span> max;\n}`,
        viz: 'fixed_slide', defaultArr: [2, 1, 5, 1, 3, 2, 1, 4], defaultK: 3,
      },
      {
        name: 'Better — Prefix Sum', dot: 'dot-better', tcClass: 'green', scClass: 'amber', tc: 'O(n)', sc: 'O(n)',
        idea: 'Precompute a prefix-sum array. For any window ending at index i, sum = <code>prefix[i+1] − prefix[i+1−k]</code>. O(n) time but O(n) extra space.',
        code: `<span class="kw">public static int</span> <span class="fn">maxSum</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> k) {\n    <span class="tp">int</span>[] <span class="vr">pre</span> = <span class="kw">new</span> <span class="tp">int</span>[arr.length + 1];\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 0; i &lt; arr.length; i++) pre[i+1] = pre[i] + arr[i];\n    <span class="tp">int</span> <span class="vr">max</span> = Integer.MIN_VALUE;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = k; i &lt;= arr.length; i++)\n        max = Math.<span class="fn">max</span>(max, pre[i] - pre[i - k]);\n    <span class="kw">return</span> max;\n}`,
        viz: 'fixed_slide', defaultArr: [2, 1, 5, 1, 3, 2, 1, 4], defaultK: 3,
      },
      {
        name: 'Optimal — Sliding Window', dot: 'dot-optimal', tcClass: 'green', scClass: 'green', tc: 'O(n)', sc: 'O(1)',
        idea: 'Build the first window of exactly k elements. Then slide right: <strong>add incoming element, subtract outgoing element</strong>. One pass, constant space.',
        code: `<span class="kw">public static int</span> <span class="fn">maxSum</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> k) {\n    <span class="tp">int</span> <span class="vr">wSum</span> = 0;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 0; i &lt; k; i++) wSum += arr[i];\n    <span class="tp">int</span> <span class="vr">max</span> = wSum;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = k; i &lt; arr.length; i++) {\n        wSum += arr[i] - arr[i - k];\n        max = Math.<span class="fn">max</span>(max, wSum);\n    }\n    <span class="kw">return</span> max;\n}`,
        viz: 'fixed_slide', defaultArr: [2, 1, 5, 1, 3, 2, 1, 4], defaultK: 3,
      },
    ],
  },
  {
    id: '03', slug: 'subarray-sum-equals-k',
    title: 'Subarray Sum Equals K',
    difficulty: 'hard', topic: 'Prefix Sum',
    tags: ['array', 'hashmap', 'prefix-sum', 'negatives'],
    desc: 'Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.\n\nA subarray is a contiguous non-empty sequence of elements within an array.\n\nExample 1:\nInput: nums = [1,1,1], k = 2\nOutput: 2\n\nExample 2:\nInput: nums = [1,2,3], k = 3\nOutput: 2',
    approaches: [
      {
        name: 'Brute Force', dot: 'dot-brute', tcClass: 'red', scClass: 'green', tc: 'O(n²)', sc: 'O(1)',
        idea: 'Check all pairs (i, j). For each i extend j rightward maintaining a running sum. Whenever sum equals k increment count. O(n²), no extra space.',
        code: `<span class="kw">public static int</span> <span class="fn">subarraySum</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> k) {\n    <span class="tp">int</span> <span class="vr">count</span> = 0;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 0; i &lt; arr.length; i++) {\n        <span class="tp">int</span> <span class="vr">sum</span> = 0;\n        <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">j</span> = i; j &lt; arr.length; j++) {\n            sum += arr[j];\n            <span class="kw">if</span> (sum == k) count++;\n        }\n    }\n    <span class="kw">return</span> count;\n}`,
        viz: 'sliding', defaultArr: [1, 1, 1, 2, 2, 2], defaultK: 2,
      },
      {
        name: 'Better', dot: 'dot-better', tcClass: 'green', scClass: 'amber', tc: 'O(n)', sc: 'O(n)',
        idea: 'For arrays with negatives there is no O(n) O(1) approach — the monotone window property breaks. Understand <em>why</em> sliding window fails: a negative element can reduce the sum even as right advances.',
        code: `<span class="cm">// Sliding window CANNOT handle negatives.</span>\n<span class="cm">// Example: arr = [1, -1, 1], k = 1</span>\n<span class="cm">// When sum &gt; k you cannot shrink left,</span>\n<span class="cm">// a future negative might reduce it.</span>\n<span class="cm">// The HashMap prefix-sum approach is optimal.</span>`,
        viz: 'hashmap', defaultArr: [1, -1, 1, 2, 2, -1], defaultK: 2,
      },
      {
        name: 'Optimal — Prefix HashMap', dot: 'dot-optimal', tcClass: 'green', scClass: 'amber', tc: 'O(n)', sc: 'O(n)',
        idea: 'Store the <strong>frequency</strong> of each prefix sum in a HashMap. Initialise with <code>{0:1}</code> to handle subarrays starting at index 0. At each step, if <code>map[sum − k]</code> exists, those earlier positions form valid subarrays ending here.',
        code: `<span class="kw">public static int</span> <span class="fn">subarraySum</span>(<span class="tp">int</span>[] arr, <span class="tp">int</span> k) {\n    HashMap&lt;<span class="tp">Integer</span>, <span class="tp">Integer</span>&gt; <span class="vr">map</span> = <span class="kw">new</span> HashMap&lt;&gt;();\n    map.<span class="fn">put</span>(0, 1);\n    <span class="tp">int</span> <span class="vr">sum</span> = 0, <span class="vr">count</span> = 0;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">x</span> : arr) {\n        sum += x;\n        count += map.<span class="fn">getOrDefault</span>(sum - k, 0);\n        map.<span class="fn">put</span>(sum, map.<span class="fn">getOrDefault</span>(sum, 0) + 1);\n    }\n    <span class="kw">return</span> count;\n}`,
        viz: 'hashmap', defaultArr: [1, -1, 1, 2, 2, -1], defaultK: 2,
      },
    ],
  },
  {
    id: '04', slug: 'longest-substring-no-repeat',
    title: 'Longest Substring Without Repeating Chars',
    difficulty: 'medium', topic: 'Sliding Window',
    tags: ['string', 'sliding-window', 'hashmap', 'two-pointer'],
    desc: 'Given a string s, find the length of the longest substring that contains no repeating characters.',
    approaches: [
      {
        name: 'Brute Force', dot: 'dot-brute', tcClass: 'red', scClass: 'amber', tc: 'O(n²)', sc: 'O(min(n,σ))',
        idea: 'For every starting index i, extend j and maintain a HashSet of seen characters. Stop when a duplicate is found. O(n²) worst case.',
        code: `<span class="kw">public static int</span> <span class="fn">lengthOfLongestSubstring</span>(<span class="tp">String</span> s) {\n    <span class="tp">int</span> <span class="vr">max</span> = 0;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 0; i &lt; s.length(); i++) {\n        HashSet&lt;<span class="tp">Character</span>&gt; <span class="vr">seen</span> = <span class="kw">new</span> HashSet&lt;&gt;();\n        <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">j</span> = i; j &lt; s.length(); j++) {\n            <span class="kw">if</span> (seen.<span class="fn">contains</span>(s.<span class="fn">charAt</span>(j))) <span class="kw">break</span>;\n            seen.<span class="fn">add</span>(s.<span class="fn">charAt</span>(j));\n            max = Math.<span class="fn">max</span>(max, j - i + 1);\n        }\n    }\n    <span class="kw">return</span> max;\n}`,
        viz: null,
      },
      {
        name: 'Better — HashSet', dot: 'dot-better', tcClass: 'amber', scClass: 'amber', tc: 'O(2n)', sc: 'O(min(n,σ))',
        idea: 'Maintain a sliding window with left/right pointers and a HashSet. When a duplicate appears at right, remove characters from left one by one. Amortised O(2n).',
        code: `<span class="kw">public static int</span> <span class="fn">lengthOfLongestSubstring</span>(<span class="tp">String</span> s) {\n    HashSet&lt;<span class="tp">Character</span>&gt; <span class="vr">set</span> = <span class="kw">new</span> HashSet&lt;&gt;();\n    <span class="tp">int</span> <span class="vr">left</span> = 0, <span class="vr">max</span> = 0;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">right</span> = 0; right &lt; s.length(); right++) {\n        <span class="kw">while</span> (set.<span class="fn">contains</span>(s.<span class="fn">charAt</span>(right)))\n            set.<span class="fn">remove</span>(s.<span class="fn">charAt</span>(left++));\n        set.<span class="fn">add</span>(s.<span class="fn">charAt</span>(right));\n        max = Math.<span class="fn">max</span>(max, right - left + 1);\n    }\n    <span class="kw">return</span> max;\n}`,
        viz: null,
      },
      {
        name: 'Optimal — HashMap Jump', dot: 'dot-optimal', tcClass: 'green', scClass: 'amber', tc: 'O(n)', sc: 'O(min(n,σ))',
        idea: 'Store the <strong>last seen index</strong> of each character. When a duplicate is found at right, jump left directly to <code>map[char] + 1</code>. Strict O(n).',
        code: `<span class="kw">public static int</span> <span class="fn">lengthOfLongestSubstring</span>(<span class="tp">String</span> s) {\n    HashMap&lt;<span class="tp">Character</span>, <span class="tp">Integer</span>&gt; <span class="vr">map</span> = <span class="kw">new</span> HashMap&lt;&gt;();\n    <span class="tp">int</span> <span class="vr">left</span> = 0, <span class="vr">max</span> = 0;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">right</span> = 0; right &lt; s.length(); right++) {\n        <span class="tp">char</span> <span class="vr">c</span> = s.<span class="fn">charAt</span>(right);\n        <span class="kw">if</span> (map.<span class="fn">containsKey</span>(c))\n            left = Math.<span class="fn">max</span>(left, map.<span class="fn">get</span>(c) + 1);\n        map.<span class="fn">put</span>(c, right);\n        max = Math.<span class="fn">max</span>(max, right - left + 1);\n    }\n    <span class="kw">return</span> max;\n}`,
        viz: null,
      },
    ],
  },
  {
    id: '05', slug: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    difficulty: 'hard', topic: 'Two Pointers',
    tags: ['array', 'two-pointer', 'prefix-max', 'stack'],
    desc: 'Given n non-negative integers representing an elevation map where each bar has width 1, compute how much water can be trapped after raining.',
    approaches: [
      {
        name: 'Brute Force', dot: 'dot-brute', tcClass: 'red', scClass: 'green', tc: 'O(n²)', sc: 'O(1)',
        idea: 'For each bar i, find max height left and right via inner loops. Water at i = <code>min(leftMax, rightMax) − height[i]</code>. O(n²).',
        code: `<span class="kw">public static int</span> <span class="fn">trap</span>(<span class="tp">int</span>[] h) {\n    <span class="tp">int</span> <span class="vr">water</span> = 0, n = h.length;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 1; i &lt; n - 1; i++) {\n        <span class="tp">int</span> <span class="vr">lMax</span> = 0, <span class="vr">rMax</span> = 0;\n        <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">j</span> = 0; j &lt;= i; j++) lMax = Math.<span class="fn">max</span>(lMax, h[j]);\n        <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">j</span> = i; j &lt; n; j++) rMax = Math.<span class="fn">max</span>(rMax, h[j]);\n        water += Math.<span class="fn">min</span>(lMax, rMax) - h[i];\n    }\n    <span class="kw">return</span> water;\n}`,
        viz: 'sliding', defaultArr: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], defaultK: 0,
      },
      {
        name: 'Better — Prefix Arrays', dot: 'dot-better', tcClass: 'green', scClass: 'amber', tc: 'O(n)', sc: 'O(n)',
        idea: 'Precompute <code>leftMax[i]</code> and <code>rightMax[i]</code> arrays in two passes. Third pass computes trapped water per bar in O(1). Three linear passes, two O(n) arrays.',
        code: `<span class="kw">public static int</span> <span class="fn">trap</span>(<span class="tp">int</span>[] h) {\n    <span class="tp">int</span> n = h.length;\n    <span class="tp">int</span>[] <span class="vr">lMax</span> = <span class="kw">new</span> <span class="tp">int</span>[n], <span class="vr">rMax</span> = <span class="kw">new</span> <span class="tp">int</span>[n];\n    lMax[0] = h[0];\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 1; i &lt; n; i++) lMax[i] = Math.<span class="fn">max</span>(lMax[i-1], h[i]);\n    rMax[n-1] = h[n-1];\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = n-2; i &gt;= 0; i--) rMax[i] = Math.<span class="fn">max</span>(rMax[i+1], h[i]);\n    <span class="tp">int</span> <span class="vr">water</span> = 0;\n    <span class="kw">for</span> (<span class="tp">int</span> <span class="vr">i</span> = 0; i &lt; n; i++) water += Math.<span class="fn">min</span>(lMax[i], rMax[i]) - h[i];\n    <span class="kw">return</span> water;\n}`,
        viz: 'sliding', defaultArr: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], defaultK: 0,
      },
      {
        name: 'Optimal — Two Pointers', dot: 'dot-optimal', tcClass: 'green', scClass: 'green', tc: 'O(n)', sc: 'O(1)',
        idea: 'Two pointers converge inward. Track <code>leftMax</code> and <code>rightMax</code> on the fly. Process whichever side has the smaller max — that side\'s water is fully determined. Single pass, O(1) space.',
        code: `<span class="kw">public static int</span> <span class="fn">trap</span>(<span class="tp">int</span>[] h) {\n    <span class="tp">int</span> <span class="vr">left</span> = 0, <span class="vr">right</span> = h.length - 1;\n    <span class="tp">int</span> <span class="vr">lMax</span> = 0, <span class="vr">rMax</span> = 0, <span class="vr">water</span> = 0;\n    <span class="kw">while</span> (left &lt; right) {\n        <span class="kw">if</span> (h[left] &lt; h[right]) {\n            lMax = Math.<span class="fn">max</span>(lMax, h[left]);\n            water += lMax - h[left++];\n        } <span class="kw">else</span> {\n            rMax = Math.<span class="fn">max</span>(rMax, h[right]);\n            water += rMax - h[right--];\n        }\n    }\n    <span class="kw">return</span> water;\n}`,
        viz: 'sliding', defaultArr: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], defaultK: 0,
      },
    ],
  },
]
