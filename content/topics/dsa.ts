import { topic, type TopicNotes } from "./define";
import { articles, type Article } from "../sources";

function library(publisher: string, base: string) {
  return (title: string, path: string): Article => ({
    publisher,
    title,
    url: base + path,
  });
}

const guide = library("USACO Guide", "https://usaco.guide/");
const algorithms = library("CP-Algorithms", "https://cp-algorithms.com/");
const ods = library(
  "Open Data Structures",
  "https://opendatastructures.org/ods-java/",
);
const mdn = library(
  "MDN Web Docs",
  "https://developer.mozilla.org/en-US/docs/Web/JavaScript/",
);
const gfg = library("GeeksforGeeks", "https://www.geeksforgeeks.org/dsa/");
const interfaces = ods("Interfaces", "1_2_Interfaces.html");
const pointers = guide("Two Pointers", "silver/two-pointers");
const prefixes = guide("Introduction to Prefix Sums", "silver/prefix-sums");

export const dsa: TopicNotes = {
  "dsa-complexity": {
    "Time complexity": topic(
      "Count how often the dominant operation runs as the input grows. Two consecutive passes add their costs. Nested passes multiply them when both cover the entire input.",
      "Orbit checks each of n parcels for a label, then weighs each parcel once. If the parcel count triples, how does the number of checks and weighings change?",
      "It triples",
      "It grows ninefold",
      "There are 2n operations. At 3n parcels there are 6n operations. No check triggers a scan of the other parcels.",
      guide("Time Complexity", "bronze/time-comp"),
    ),
    "Space complexity": topic(
      "Auxiliary space measures the peak working storage beyond the input. A temporary copy can dominate that peak even if it is discarded before the function returns.",
      "Orbit duplicates an array of n prices, scans the copy for a total and discards it. Which bound best describes the extra storage at peak?",
      "Θ(n)",
      "Θ(1)",
      "The copy contains n entries at once. The total and loop index add only a fixed amount of storage.",
      gfg(
        "What is the difference between Auxiliary space and Space Complexity?",
        "what-is-the-difference-between-auxiliary-space-and-space-complexity/",
      ),
    ),
    "Mathematical fundamentals": topic(
      "Combinations count selections where order has no meaning. Multiplying the number of choices at each step initially counts ordered arrangements.",
      "Orbit picks three different scents from five for a gift box. Rearranging the scents produces the same box. How many distinct boxes are possible?",
      "10 boxes",
      "60 boxes",
      "The 5 × 4 × 3 ordered picks include six permutations of each trio. Dividing 60 by 6 leaves 10 selections.",
      algorithms(
        "Binomial Coefficients",
        "combinatorics/binomial-coefficients.html",
      ),
    ),
    Recursion: topic(
      "Each recursive call needs a smaller problem and a stopping condition. The base case contributes its own return value when the waiting calls resume.",
      "A packing routine counts one carton for each positive quantity and recurses on the quantity minus four. It returns zero for a nonpositive quantity. What does it return for nine items?",
      "3 cartons",
      "2 cartons",
      "Quantities 9, 5 and 1 each require a carton. The call with −3 stops the recursion, so even the partly filled carton counts.",
      mdn("Functions", "Guide/Functions"),
    ),
  },
  "dsa-collections": {
    Arrays: topic(
      "An array represents positions with zero-based indices. In a packed array, inserting inside the sequence shifts the following elements to preserve order.",
      "Orbit inserts a new pickup stop at index 2 of a packed route [A, B, C, D, E]. How many existing stops change index?",
      "3 stops",
      "2 stops",
      "The insertion goes before C. Stops C, D and E move one position to the right while A and B stay put.",
      ods("Array-Based Lists", "2_Array_Based_Lists.html"),
    ),
    Strings: topic(
      "JavaScript string length counts UTF-16 code units. A single Unicode code point outside the basic multilingual plane occupies two units.",
      "Orbit stores a parcel badge as the letter A, one 📦 character and the letter B. What does the JavaScript length property report?",
      "4",
      "3",
      "Each Latin letter takes one unit. The parcel symbol takes a pair, bringing the total to four despite the three visible symbols.",
      mdn("String: length", "Reference/Global_Objects/String/length"),
    ),
    Matrices: topic(
      "A JavaScript matrix can store one array per row. Filling its outer array with a single row object repeats a reference to that row.",
      "Orbit creates a two-row seat grid by filling both entries with the same [0, 0] array. After changing the first row’s second entry to 1, what does the second row contain?",
      "[0, 1]",
      "[0, 0]",
      "Both row positions refer to the edited array. Independent seats require a fresh array for each row.",
      mdn("Array.prototype.fill()", "Reference/Global_Objects/Array/fill"),
    ),
    Hashing: topic(
      "A hash function maps a key to a bucket. Several keys can land in one bucket, so a table with chaining checks the actual keys stored there.",
      "Orbit groups numeric labels by their remainder after division by five. Both 7 and 12 are stored. Does looking up 17 find an existing label?",
      "No, the bucket contains only 7 and 12",
      "Yes, all three labels have remainder 2",
      "The hash narrows the search to bucket 2. Neither stored key equals 17, so the lookup misses.",
      ods("Hash Tables", "5_Hash_Tables.html"),
    ),
    "Frequency counting": topic(
      "A frequency table stores one counter per distinct key. JavaScript Map keeps numeric and string keys distinct even if they look the same in a log.",
      "Orbit records scans with keys 5, “5”, 5 and “05”. Without converting the keys, what count does the numeric key 5 hold?",
      "2 scans",
      "3 scans",
      "The first and third scans increment the same numeric counter. Each text representation gets its own entry.",
      mdn("Map", "Reference/Global_Objects/Map"),
    ),
  },
  "dsa-search": {
    Sorting: topic(
      "A stable sort preserves the input order of entries that compare equal. JavaScript’s array sort is stable when given a consistent comparator.",
      "Orbit receives parcel A at 4 kg, B at 2 kg and C at 4 kg in that order. A numeric comparator sorts by ascending weight alone. Which sequence results?",
      "B, A, C",
      "B, C, A",
      "B is lighter than both other parcels. The two 4 kg entries compare equal, so A stays ahead of C.",
      articles.sort,
    ),
    "Binary search": topic(
      "Binary search can locate a boundary in a monotone predicate. An exclusive upper bound can equal the array length, even when no entry satisfies the predicate.",
      "Orbit looks for the first slot strictly later than 18 in [10, 14, 18, 18]. Where would it insert an 18 after all equal times, using zero-based indices?",
      "Index 4",
      "Index 3",
      "No existing slot is later than 18. Index 3 still holds an equal time, so the insertion point is just past the final entry.",
      algorithms("Binary Search", "num_methods/binary_search.html"),
    ),
    Intervals: topic(
      "The union of time intervals counts each covered minute once. Half-open intervals include their start and exclude their end, so adjacent slots have no overlap.",
      "An Orbit dock is occupied during minutes [2, 7), [5, 8) and [8, 10). For how many minutes is it busy?",
      "8 minutes",
      "10 minutes",
      "The first two bookings share minutes 5 and 6. Removing that double count leaves continuous coverage from minute 2 to minute 10.",
      algorithms(
        "Length of the union of segments",
        "geometry/length-of-segments-union.html",
      ),
    ),
    "Searching techniques": topic(
      "A linear search can stop at the first matching item in unsorted data. JavaScript findIndex checks in increasing index order and returns −1 on a miss.",
      "Orbit checks stock counts [0, 6, 9, 2] for the first shelf with at least five items. How many times does findIndex call its test?",
      "Twice",
      "Four times",
      "The first test fails at zero. The second succeeds at six and returns index 1 immediately, leaving the two later shelves untouched.",
      mdn(
        "Array.prototype.findIndex()",
        "Reference/Global_Objects/Array/findIndex",
      ),
    ),
  },
  "dsa-windows": {
    "Two pointers": topic(
      "On a sorted list, moving one endpoint can eliminate a whole set of impossible pairs. The sum of the smallest and largest remaining values determines which end can move safely.",
      "Orbit needs two distinct packs totalling 12 kg from [2, 4, 7, 8]. The first endpoint pair totals 10 kg. Which pack can the search discard?",
      "The 2 kg pack",
      "The 8 kg pack",
      "Even its heaviest partner leaves the 2 kg pack short of 12. The 8 kg pack still has a valid partner at 4 kg.",
      pointers,
    ),
    "Sliding windows": topic(
      "A fixed-width window advances by removing the outgoing item and including the next one. Keeping a running total avoids adding all the shared entries again.",
      "Orbit checks three-day net sales [8, −2, 5] and then records a fourth day of 6. What is the new three-day total?",
      "9",
      "17",
      "The previous total was 11. Subtracting the expired 8 and adding 6 gives 9. Keeping 8 would count four days.",
      pointers,
    ),
    "Prefix sums": topic(
      "A prefix table can start with zero and record the sum before each index. Subtracting two boundaries then gives the sum across a half-open range.",
      "Orbit’s prefix totals are [0, 4, 11, 13, 22]. How many orders arrived on the second and third days together?",
      "9 orders",
      "13 orders",
      "The first three days contain 13 orders. Subtract the first day’s four to leave the seven and two from the requested days.",
      prefixes,
    ),
    "Difference arrays": topic(
      "A difference array stores changes to a running value. Overlapping additions combine at their boundaries, and a running sum recovers the effective value at each position.",
      "Orbit starts with zero extra staff. Its daily staffing changes for Monday through Thursday are [+3, +2, −3, −2]. How many extra staff work on Wednesday after that day’s change?",
      "2",
      "0",
      "Monday and Tuesday raise the running total to five. Wednesday removes three, so the second group remains until Thursday.",
      guide("More on Prefix Sums", "silver/more-prefix-sums"),
      prefixes,
    ),
  },
  "dsa-linear": {
    "Linked lists": topic(
      "In a singly linked list, each node points to its successor. Changing one link can remove a span from the chain reached through the head.",
      "Orbit’s dispatch route follows A → B → C → D. The dispatcher changes only A’s next link to D. Which stops can a walk starting at A now visit?",
      "A and D",
      "A, C and D",
      "The first hop now reaches D directly. B and C may still exist elsewhere in memory but neither is reachable from A.",
      ods("Linked Lists", "3_Linked_Lists.html"),
    ),
    Stacks: topic(
      "A stack exposes the most recently pushed entry first. Undo histories often store one reversible action per entry.",
      "An Orbit shopper adds a mug, changes its colour, then adds a pen. They undo twice, reversing one action at a time. What remains?",
      "The mug in its original colour",
      "The pen alone",
      "The pen addition is undone first, followed by the colour change. The original mug addition is still on the stack.",
      interfaces,
    ),
    Queues: topic(
      "A first-in, first-out queue removes the oldest waiting entry. A requeued job joins the back when the service treats retries like new arrivals.",
      "Orbit has labels A, B and C waiting in that order. Printing A fails, and the worker puts A at the back. Which label prints next?",
      "B",
      "A",
      "The retry joins behind both waiting labels, producing B, C, A. Retrying A immediately would require a different policy.",
      interfaces,
    ),
    Deques: topic(
      "A double-ended queue supports insertion and removal at either end. Its behaviour depends on which end each operation uses.",
      "Orbit’s van has crates [A, B, C] from front to back. A loader adds X at the front, removes the back crate, then adds Y at the back. Which crate leaves on the next removal from the back?",
      "Y",
      "B",
      "The first removal takes C. Adding Y leaves [X, A, B, Y], so Y is now closest to the back door.",
      interfaces,
    ),
  },
  "dsa-trees": {
    Trees: topic(
      "A rooted tree has a unique path from the root to each node. Measuring depth in edges gives the root depth zero, and the deepest node determines the tree’s height.",
      "Orbit’s category tree has paths Shop → Home → Kitchen → Mugs and Shop → Clothing → Hats, with no other branches. What is its height in edges?",
      "3",
      "4",
      "The path to Mugs contains four nodes joined by three edges. The shorter path to Hats does not determine the height.",
      ods("Binary Trees", "6_Binary_Trees.html"),
    ),
    "Binary search trees": topic(
      "With distinct keys, every key in a node’s left subtree must be smaller than that node. The corresponding right subtree contains only larger keys. These bounds apply to all descendants.",
      "Orbit’s price tree has root 50, left child 30 and a right child of 30 priced at 55. Is this a valid binary search tree?",
      "No, 55 violates the root’s upper bound on its left subtree",
      "Yes, 55 is larger than its parent 30",
      "A lookup for 55 would move right at 50 and miss the misplaced node. Checking each parent in isolation misses the inherited bound.",
      ods(
        "BinarySearchTree: An Unbalanced Binary Search Tree",
        "6_2_BinarySearchTree_Unbala.html",
      ),
    ),
    Heaps: topic(
      "A binary min-heap requires each parent to be no greater than its children. It places the minimum at the root but leaves siblings unordered.",
      "Orbit stores dispatch deadlines in level order as [2, 9, 4, 11, 12, 7]. Does this array satisfy the min-heap rule?",
      "Yes, every parent meets the rule",
      "No, 9 comes before 4",
      "The children of 2 are 9 and 4. The children of 9 are 11 and 12, and 4 has child 7. No parent exceeds its children.",
      ods(
        "BinaryHeap: An Implicit Binary Tree",
        "10_1_BinaryHeap_Implicit_Bi.html",
      ),
    ),
    Tries: topic(
      "A trie follows one character per edge and can share a path between several stored keys. A marker distinguishes the end of a stored word from a shorter prefix.",
      "Orbit inserts CAPE and CAPER into an empty trie. Would an exact lookup for CAP succeed?",
      "No, CAP is only a prefix",
      "Yes, the path for CAP exists",
      "The traversal reaches the P node, but only the E and R nodes end stored words. A prefix lookup would answer a different question.",
      gfg("Trie Data Structure", "trie-insert-and-search/"),
    ),
  },
  "dsa-graphs": {
    "Graph traversal": topic(
      "Breadth-first traversal explores a graph in layers from a starting vertex. Marking vertices when discovered prevents duplicate visits where routes meet.",
      "Orbit’s one-way links are A → B, A → C, B → D, C → D and D → A. Starting at A, how many distinct hubs does a full traversal visit?",
      "4 hubs",
      "5 hubs",
      "The route branches to B and C, then converges on D. D counts once, and the link back to A reaches an already visited hub.",
      algorithms("Breadth First Search", "graph/breadth-first-search.html"),
    ),
    "Shortest paths": topic(
      "A weighted path costs the sum of its edge weights. With nonnegative weights, Dijkstra’s algorithm finalises the unsettled vertex with the smallest known distance.",
      "Orbit’s direct route from S to T takes 14 minutes. Via X it takes 5 then 6 minutes. Via Y it takes 2 then 10 minutes. Which route has the lowest total?",
      "Via X in 11 minutes",
      "Via Y in 12 minutes",
      "The cheapest first hop reaches Y, but its remaining leg is longer. The complete totals are 14, 11 and 12 minutes.",
      algorithms(
        "Dijkstra - finding shortest paths from given vertex",
        "graph/dijkstra.html",
      ),
    ),
    "Topological sorting": topic(
      "A topological order puts the source of every directed edge before its destination. Independent tasks may trade places without changing the constraints.",
      "An Orbit campaign needs a photo and a description before publication. Neither preparation depends on the other. How many valid orders of these three tasks exist?",
      "2 orders",
      "1 order",
      "Publication must be last, while either the photo or the description can come first. No dependency chooses between them.",
      algorithms("Topological Sorting", "graph/topological-sort.html"),
    ),
    "Union-find": topic(
      "Union-find keeps a partition of the items into disjoint groups. A union reduces the group count only when its endpoints currently belong to different groups.",
      "Orbit starts with five isolated pickup points A through E. It joins A and B, B and C, A and C, then D and E. How many groups remain?",
      "2 groups",
      "1 group",
      "A, B and C already share a group before the third union. Joining D and E forms a second group with no link to the first.",
      algorithms(
        "Disjoint Set Union",
        "data_structures/disjoint_set_union.html",
      ),
    ),
  },
  "dsa-strategies": {
    "Greedy algorithms": topic(
      "A greedy policy commits to one local choice at a time. To trust it, check whether a better complete plan could require rejecting that choice.",
      "One Orbit repair bench can take either a job from 8 to 12 or two jobs from 9 to 10 and 10 to 11. Jobs may meet at an endpoint. Does accepting the earliest starting job maximise completed jobs?",
      "No, the shorter jobs together complete more work by job count",
      "Yes, starting earlier always maximises the job count",
      "The 8 to 12 booking blocks both later jobs. Taking the compatible 9 to 10 and 10 to 11 bookings completes two jobs instead of one.",
      guide("Introduction to Greedy Algorithms", "bronze/intro-greedy"),
    ),
    Backtracking: topic(
      "Backtracking builds a candidate one choice at a time. After exploring a branch it restores the previous state so that sibling branches start with the same available choices.",
      "Orbit tries every two-letter display code using A, B and C without repeating a letter within one code. After exploring AB and AC, can a branch starting with B still produce BA?",
      "Yes, A becomes available again",
      "No, the first branch used A permanently",
      "Leaving the A branch removes A from the current partial code. The new B branch forbids only B at its next position.",
      gfg("Backtracking Algorithm", "backtracking-algorithms/"),
    ),
    "Dynamic programming": topic(
      "Dynamic programming reuses the value of a smaller state. In a selection problem where each offer is usable once, the state must distinguish which offers remain as well as the available budget.",
      "Orbit has a single voucher worth 7 points costing 2 credits. A shopper has 4 credits. A table reports 14 points from that one voucher. What assumption has the table made?",
      "The same voucher can be chosen twice",
      "Unused credits must always be discarded",
      "Four credits can pay for two copies, but the single-use rule leaves only one. Reusing a state that still includes the chosen offer changes the problem.",
      algorithms("Knapsack Problem", "dynamic_programming/knapsack.html"),
    ),
    "Bit manipulation": topic(
      "For JavaScript Number operands, left shift converts the value to a signed 32-bit integer and uses the shift count modulo 32. Distinct flag positions can therefore collide.",
      "Orbit assigns a feature flag with 1 << 32 using JavaScript Numbers. How does it compare with the flag from 1 << 0?",
      "Both flags equal 1",
      "The first flag equals 4,294,967,296",
      "Only the low five bits of the shift count are used. The count 32 becomes zero, so a 33rd independent flag needs another representation.",
      mdn("Left shift (<<)", "Reference/Operators/Left_shift"),
    ),
  },
  "dsa-optimisation": {
    "Advanced data structures": topic(
      "A sparse table precomputes summaries of power-of-two ranges in static data. Two overlapping ranges can answer a minimum query because repeating a value cannot change the minimum.",
      "Orbit’s frozen price list is [9, 4, 8, 7, 6]. A query combines the first four and last four prices. Can it also obtain the total simply by adding those two range sums?",
      "No, three prices would count twice",
      "Yes, the two ranges cover the whole list",
      "The common entries 4, 8 and 7 contribute twice. Repetition is harmless for a minimum but changes a sum.",
      algorithms("Sparse Table", "data_structures/sparse-table.html"),
    ),
    "Algorithm selection": topic(
      "Compare preprocessing and query costs over the whole workload. A single scan can be preferable for one query, while a reusable table can pay off across many unchanged ranges.",
      "Orbit has 1,000 fixed daily counts and 500 requests for range totals. Scanning each request reads its 200 entries. Building a prefix table reads 1,000 entries, then each request reads two table values. Which approach reads fewer entries overall?",
      "The prefix table with 2,000 reads",
      "The repeated scans with 100,000 reads",
      "The table costs 1,000 + 500 × 2 reads, versus 500 × 200 for the scans. The comparison assumes the counts stay fixed between requests.",
      prefixes,
    ),
    Optimisation: topic(
      "Block decomposition stores a summary per block. A range query can use whole-block summaries and read individual values only at partial boundaries.",
      "Orbit groups 20 shelf counts into blocks 1–5, 6–10, 11–15 and 16–20. To total shelves 4 through 17 inclusive, how many individual counts must it read if it uses every fully covered block sum?",
      "4 individual counts",
      "10 individual counts",
      "The two middle blocks are fully covered. Only shelves 4, 5, 16 and 17 need individual reads, in addition to the two stored sums.",
      algorithms(
        "Sqrt Decomposition",
        "data_structures/sqrt_decomposition.html",
      ),
    ),
    "Fenwick trees": topic(
      "A one-based Fenwick tree stores a sum at each index for a block ending there. The lowest set bit of the index gives the length of that block.",
      "Orbit’s Fenwick tree tracks daily sales. Day 12 has binary index 1100, whose lowest set bit has value 4. Which days contribute to the stored sum at index 12?",
      "Days 9 through 12",
      "Days 8 through 12",
      "The block contains exactly four days and includes its endpoint. Counting back four positions inclusively starts at 12 − 4 + 1.",
      algorithms("Fenwick Tree", "data_structures/fenwick.html"),
    ),
    "Segment trees": topic(
      "A segment tree stores a summary for each interval. After a point edit, summaries on the path from the edited leaf to the root must agree with their children again.",
      "Orbit stores stock minima in a segment tree over [3, 8, 2, 6]. The third value rises to 9. What minimum should the root report now?",
      "3",
      "6",
      "The right pair’s minimum becomes 6. The left pair still has minimum 3, so the root must compare both child summaries.",
      algorithms("Segment Tree", "data_structures/segment_tree.html"),
    ),
  },
};
