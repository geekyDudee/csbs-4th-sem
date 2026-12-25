// CSBS 4th Sem — Heritage Institute of Technology, Kolkata (Authored by Aniket Ghosh 2560057)
const STUDY_DATA = {
  "meta": {
    "siteName": "CSBS 4th Sem",
    "program": "B.Tech CSBS — 2nd Year, 2nd Semester",
    "totalCredits": 19,
    "theoryCredits": 19,
    "institution": "Heritage Institute of Technology, Kolkata",
    "author": "Aniket Ghosh (2560057)"
  },
  "subjects": [
    {
      "id": "cbs2201",
      "code": "CBS2201",
      "short": "DAA",
      "name": "Design and Analysis of Algorithms",
      "icon": "🧮",
      "credits": 4,
      "examPattern": "60 Marks | 2.5 hrs | Group A (12×1 MCQs/Blanks) + 4 from Groups B–E (12 marks each)",
      "compiledPdf": "CBS2201_DAA_Syllabus_and_PYQs_2022_to_2026.pdf",
      "prereqTopics": [
        {
          "id": "daa-p-1",
          "title": "Prerequisite: Recurrence Relations & Loop Complexity Basics",
          "note": "Needed before Master Theorem & Sorting analysis",
          "videos": [
            {
              "title": "Recurrence Relations Basics — Abdul Bari",
              "url": "https://www.youtube.com/watch?v=4V30R3I1vLI"
            },
            {
              "title": "Asymptotic Notations (Big-O, Omega, Theta) — Abdul Bari",
              "url": "https://www.youtube.com/watch?v=A03oI0znAoc"
            }
          ]
        },
        {
          "id": "daa-p-2",
          "title": "Prerequisite: Binary Trees, Queues, Stacks & Graph Representation",
          "note": "Needed before Heapsort, BFS/DFS, MST & Shortest Paths",
          "videos": [
            {
              "title": "BFS & DFS Graph Traversal (Queue/Stack) — Gate Smashers",
              "url": "https://www.youtube.com/watch?v=N2P7w22tN9c"
            },
            {
              "title": "Heap, Heapify & Heap Sort — Abdul Bari",
              "url": "https://www.youtube.com/watch?v=HqPJF2L5h9U"
            }
          ]
        }
      ],
      "modules": [
        {
          "id": "daa-m1",
          "shortName": "Module I",
          "name": "Module I: Asymptotics, Recurrences & Divide-and-Conquer",
          "prereqs": [
            "daa-p-1"
          ],
          "topics": [
            {
              "id": "daa-1-1",
              "title": "Asymptotic Notations (Big-O, Omega, Theta) & Mathematical Proofs",
              "priority": "MUST",
              "note": "Repeated in 2022–2026 (polynomial O(n^m), frequency count, growth order)",
              "videos": [
                {
                  "title": "Asymptotic Notations (Big-O, Omega, Theta) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=A03oI0znAoc"
                }
              ]
            },
            {
              "id": "daa-1-2",
              "title": "Master Theorem & Recursion-Tree / Substitution Method",
              "priority": "MUST",
              "note": "Asked every single year (2022–2026) in Group B",
              "videos": [
                {
                  "title": "Master Theorem (Dividing Functions) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=OynWkEj0S-s"
                },
                {
                  "title": "Master Theorem (Decreasing Functions) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=CyknhZbfMqc"
                }
              ]
            },
            {
              "id": "daa-1-3",
              "title": "Generating Functions for Recurrence Relations",
              "priority": "HIGH",
              "note": "Asked in 2024 and 2025 (4–6 marks)",
              "videos": [
                {
                  "title": "Iterative & Recurrence Methods — Learn IT Easy",
                  "url": "https://www.youtube.com/watch?v=MOAVDta-0as"
                },
                {
                  "title": "Recurrence Relations Basics — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=4V30R3I1vLI"
                }
              ]
            },
            {
              "id": "daa-1-4",
              "title": "Merge Sort & Quick Sort (Step-by-Step Analysis, Stable/In-place)",
              "priority": "MUST",
              "note": "Asked in 2022, 2024, 2025, 2026",
              "videos": [
                {
                  "title": "Merge Sort Algorithm & Analysis — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=mB5HXBb_HY8"
                },
                {
                  "title": "QuickSort Algorithm & Analysis — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=7h1s2SojIRw"
                }
              ]
            },
            {
              "id": "daa-1-5",
              "title": "Strassen's Matrix Multiplication vs Standard D&C",
              "priority": "HIGH",
              "note": "Direct comparison asked in 2024 and 2026",
              "videos": [
                {
                  "title": "Strassen's Matrix Multiplication — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=0oJyNmEbS4w"
                }
              ]
            },
            {
              "id": "daa-1-6",
              "title": "Heapsort, Build-Max-Heap & Priority Queues",
              "priority": "MUST",
              "note": "Exact array L={81,89,9,11,14,76,54,22} repeated in 2024 & 2026",
              "videos": [
                {
                  "title": "Heap Sort with Example (Heapify) — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=nJ6FdAIr_6g"
                },
                {
                  "title": "Heap, Heapify & Heap Sort — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=HqPJF2L5h9U"
                }
              ]
            },
            {
              "id": "daa-1-7",
              "title": "Lower Bound Theory Ω(n log n) & UNION-FIND",
              "priority": "LOW",
              "note": "Rarely asked as a full descriptive question",
              "videos": [
                {
                  "title": "Asymptotic Notations (Big-O, Omega, Theta) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=A03oI0znAoc"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "daa-q1",
              "topicId": "daa-1-1",
              "year": "PYQ 2024 & 2025",
              "marks": 4,
              "question": "Calculate the order of time complexity using Frequency Count Method:\nA() { n = 2^(2^k); for(i=1; i<=n; i++) { j=2; while(j<=n) { j = j^2; printf(\"HIT\"); } } }",
              "solution": "1. Outer loop runs i = 1 to n -> executes n times.\n2. Inner while loop updates j: 2, 2^2, 2^4, 2^8, ..., 2^(2^m) <= n.\n3. Taking log2 twice: 2^m <= log2(n) => m <= log2(log2(n)).\n   Since n = 2^(2^k), log2(log2(n)) = k, so inner loop executes (k + 1) = Θ(log log n) times per outer iteration.\n4. Total frequency of printf(\"HIT\") = n · log2(log2(n)) = n · k.\n5. Time Complexity = Θ(n log log n).",
              "videos": [
                {
                  "title": "Asymptotic Notations (Big-O, Omega, Theta) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=A03oI0znAoc"
                }
              ]
            },
            {
              "id": "daa-q2",
              "topicId": "daa-1-2",
              "year": "PYQ 2025 & 2026",
              "marks": 4,
              "question": "Solve using Master Theorem:\n(i) T(n) = 2T(n/4) + n^0.51\n(ii) T(n) = 8T(n/2) + n^2",
              "solution": "(i) a = 2, b = 4, f(n) = n^0.51.\n    n^(log_b a) = n^(log_4 2) = n^0.5.\n    Since f(n) = Ω(n^(0.5 + ε)) with ε = 0.01 and regularity holds (2(n/4)^0.51 <= c·n^0.51 for c < 1),\n    Case 3 applies => T(n) = Θ(n^0.51).\n\n(ii) a = 8, b = 2, f(n) = n^2.\n    n^(log_2 8) = n^3.\n    Since f(n) = O(n^(3 - ε)) with ε = 1,\n    Case 1 applies => T(n) = Θ(n^3).",
              "videos": [
                {
                  "title": "Master Theorem (Dividing Functions) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=OynWkEj0S-s"
                }
              ]
            },
            {
              "id": "daa-q3",
              "topicId": "daa-1-3",
              "year": "PYQ 2024",
              "marks": 6,
              "question": "Consider the sequence 1, 3, 7, 15, 31, 63... satisfying a_n = 3a_(n-1) - 2a_(n-2) with a_0 = 1, a_1 = 3. Find the Generating Function G(x).",
              "solution": "1. Let G(x) = Σ (n>=0) a_n x^n = a_0 + a_1 x + Σ (n>=2) a_n x^n.\n2. Substitute a_n = 3a_(n-1) - 2a_(n-2) for n >= 2:\n   G(x) - 1 - 3x = 3x(G(x) - 1) - 2x^2 G(x).\n3. Rearrange all G(x) terms to LHS:\n   G(x)(1 - 3x + 2x^2) = 1 + 3x - 3x = 1.\n4. Factor denominator: 1 - 3x + 2x^2 = (1 - x)(1 - 2x).\n5. Generating Function: G(x) = 1 / [(1 - x)(1 - 2x)] = 2/(1 - 2x) - 1/(1 - x), which yields a_n = 2^(n+1) - 1.",
              "videos": [
                {
                  "title": "Iterative & Recurrence Methods — Learn IT Easy",
                  "url": "https://www.youtube.com/watch?v=MOAVDta-0as"
                },
                {
                  "title": "Recurrence Relations Basics — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=4V30R3I1vLI"
                }
              ]
            },
            {
              "id": "daa-q4",
              "topicId": "daa-1-4",
              "year": "PYQ 2026",
              "marks": 5,
              "question": "Perform a step-by-step analysis of Quick Sort on [10, 80, 30, 90, 40, 50, 70] (pivot = last element) and state Best, Average, and Worst case complexities.",
              "solution": "1. Pivot = 70: elements < 70 go left, > 70 go right.\n   After Partition 1: [10, 30, 40, 50, (70), 90, 80]. Pivot 70 is in final index 4.\n2. Left subarray [10, 30, 40, 50] with pivot 50 -> [10, 30, 40, (50)] -> recursively sorts to [10, 30, 40, 50].\n3. Right subarray [90, 80] with pivot 80 -> [(80), 90].\n4. Final Sorted Array: [10, 30, 40, 50, 70, 80, 90].\n5. Complexities: Best = Θ(n log n) (balanced splits), Average = Θ(n log n), Worst = Θ(n^2) (already sorted/reverse sorted when choosing end pivot).",
              "videos": [
                {
                  "title": "QuickSort Algorithm & Analysis — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=7h1s2SojIRw"
                },
                {
                  "title": "Merge Sort Step-by-Step Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=tn9hxD8gx2M"
                }
              ]
            },
            {
              "id": "daa-q5",
              "topicId": "daa-1-5",
              "year": "PYQ 2024 & 2026",
              "marks": 4,
              "question": "Compare and contrast Strassen's Matrix Multiplication with Standard Divide & Conquer Matrix Multiplication.",
              "solution": "1. Standard D&C: Splits n×n matrices into four (n/2)×(n/2) submatrices -> needs 8 recursive multiplications + 4 additions.\n   Recurrence: T(n) = 8T(n/2) + Θ(n^2) => Θ(n^3).\n2. Strassen's Method: Uses 7 clever products (P1..P7) + 18 additions/subtractions.\n   Recurrence: T(n) = 7T(n/2) + Θ(n^2) => Θ(n^(log_2 7)) ≈ Θ(n^2.81).\n3. Trade-off: Strassen is asymptotically faster for very large matrices, but has larger constant factors, higher memory overhead, and slightly lower numerical stability.",
              "videos": [
                {
                  "title": "Strassen's Matrix Multiplication — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=0oJyNmEbS4w"
                }
              ]
            },
            {
              "id": "daa-q6",
              "topicId": "daa-1-6",
              "year": "PYQ 2024 & 2026",
              "marks": 6,
              "question": "Perform Heap Sort on L = {81, 89, 9, 11, 14, 76, 54, 22}. Illustrate Build-Max-Heap and repeated root extraction.",
              "solution": "1. Build-Max-Heap (heapify from index floor(8/2)=4 down to 1, 1-indexed):\n   - i=4 (11, child 22): swap -> [81, 89, 9, 22, 14, 76, 54, 11]\n   - i=3 (9, children 76,54): swap with 76 -> [81, 89, 76, 22, 14, 9, 54, 11]\n   - i=2 (89, children 22,14): already max-heap\n   - i=1 (81, children 89,76): swap with 89 -> [89, 81, 76, 22, 14, 9, 54, 11]\n2. Extract Max & Heapify repeatedly (swap root with last unsorted element):\n   - Swap 89 & 11 -> heapify(7): [81, 22, 76, 11, 14, 9, 54 | 89]\n   - Swap 81 & 54 -> heapify(6): [76, 22, 54, 11, 14, 9 | 81, 89]\n   - Continue until size 1 -> Final Sorted Array: [9, 11, 14, 22, 54, 76, 81, 89].\n3. Time Complexity: O(n log n) always; Space: O(1) in-place.",
              "videos": [
                {
                  "title": "Heap Sort with Example (Heapify) — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=nJ6FdAIr_6g"
                },
                {
                  "title": "Heap, Heapify & Heap Sort — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=HqPJF2L5h9U"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-daa-m1-1",
              "year": "PYQ 2024 & 2025",
              "q": "What is the auxiliary space complexity of Merge Sort?",
              "options": [
                "O(1)",
                "O(log n)",
                "O(n)",
                "O(n log n)"
              ],
              "ans": 2,
              "shortExp": "Merge Sort requires an extra temporary array of size n during the merge step, giving O(n) auxiliary space.",
              "longExp": "Merge Sort works by recursively dividing the input array into halves until subarrays of size 1 are reached, and then merging sorted halves back together. While the recursion stack itself takes O(log n) space, merging two sorted subarrays of combined size n cannot be done cleanly in-place in standard Merge Sort — it allocates temporary arrays totaling n elements to hold the merged result before copying back. Therefore, auxiliary space = O(n) + O(log n) = O(n). (By contrast, Heap Sort is O(1) in-place, and Quick Sort takes O(log n) average / O(n) worst-case recursion stack space.)"
            },
            {
              "id": "ga-daa-m1-2",
              "year": "PYQ 2024 & 2026",
              "q": "In Heap Sort (using a Min-Heap), after repeatedly deleting the minimum element and placing it at the end of the array, the array will contain elements in:",
              "options": [
                "Increasing sorted order",
                "Decreasing sorted order",
                "Tree inorder",
                "Tree preorder"
              ],
              "ans": 1,
              "shortExp": "Deleting the minimum repeatedly places the smallest elements at the back of the array, leaving elements in decreasing order.",
              "longExp": "In standard in-place Heap Sort, each deletion swaps the root (index 0) with the last element of the active heap and shrinks the heap size by 1. When you use a MAX-Heap, the largest element moves to the end first, producing an INCREASING (ascending) sorted array. When you use a MIN-Heap, the smallest element is placed at index n-1, the second smallest at n-2, and so on down to index 0 — resulting in a DECREASING (descending) sorted array."
            },
            {
              "id": "ga-daa-m1-3",
              "year": "PYQ 2024",
              "q": "What is the solution to the recurrence relation T(n) = 2T(n/2) + n, where T(1) = 1?",
              "options": [
                "O(n)",
                "O(n log n)",
                "O(n²)",
                "O(2^n)"
              ],
              "ans": 1,
              "shortExp": "By Master Theorem Case 2 (a=2, b=2, n^(log_2 2) = n = f(n)), T(n) = Θ(n log n).",
              "longExp": "Compare T(n) = 2T(n/2) + n against the Master Theorem form T(n) = aT(n/b) + f(n): here a = 2, b = 2, and f(n) = n. First compute the critical exponent c = log_b(a) = log_2(2) = 1, so n^c = n^1 = n. Since f(n) = Θ(n^c · log^0 n), Master Theorem Case 2 applies directly: T(n) = Θ(n^c · log^(k+1) n) = Θ(n log n). Intuitively, the recursion tree has log_2(n) levels and each level does exactly n work, totaling n log n (the exact recurrence of Merge Sort!)."
            }
          ]
        },
        {
          "id": "daa-m2",
          "shortName": "Module II",
          "name": "Module II: Graph Traversal & Greedy Method",
          "prereqs": [
            "daa-p-2",
            "daa-1-1"
          ],
          "topics": [
            {
              "id": "daa-2-1",
              "title": "BFS & DFS Traversal (Step-by-step Queue/Stack Trace & Edge Types)",
              "priority": "MUST",
              "note": "Appeared in 2023, 2024, 2025, 2026",
              "videos": [
                {
                  "title": "BFS & DFS Graph Traversal (Queue/Stack) — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=N2P7w22tN9c"
                },
                {
                  "title": "BFS & DFS Step-by-Step Trace — Jenny's Lectures",
                  "url": "https://www.youtube.com/watch?v=vf-cxgUXcMk"
                }
              ]
            },
            {
              "id": "daa-2-2",
              "title": "Best-First Search & Bidirectional Search",
              "priority": "LOW",
              "note": "Best-First appears mainly in Group A MCQs",
              "videos": [
                {
                  "title": "Best-First Search Algorithm — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=7ffDUDjwz5E"
                }
              ]
            },
            {
              "id": "daa-2-3",
              "title": "Fractional Knapsack Problem (Greedy Ratio Numericals)",
              "priority": "MUST",
              "note": "Identical data repeated in 2024 & 2025!",
              "videos": [
                {
                  "title": "Fractional Knapsack Problem (Greedy) — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=M79iHjAG1tg"
                },
                {
                  "title": "Fractional Knapsack Solved Example — Jenny's Lectures",
                  "url": "https://www.youtube.com/watch?v=xZfmHVi7FMg"
                }
              ]
            },
            {
              "id": "daa-2-4",
              "title": "Job Sequencing with Deadlines",
              "priority": "HIGH",
              "note": "Asked in 2022 and 2024",
              "videos": [
                {
                  "title": "Job Sequencing with Deadlines — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=Tpp7o0jQ-8w"
                }
              ]
            },
            {
              "id": "daa-2-5",
              "title": "Minimum Spanning Tree — Prim's & Kruskal's Algorithms",
              "priority": "MUST",
              "note": "Appeared in 2022, 2023, 2025, 2026",
              "videos": [
                {
                  "title": "Prim's & Kruskal's MST Algorithms — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=4ZlRH0eK-qQ"
                },
                {
                  "title": "Prim's Algorithm vs Kruskal's — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=_KX8GDvRzBc"
                }
              ]
            },
            {
              "id": "daa-2-6",
              "title": "Dijkstra's Algorithm & O(E log V) Complexity Proof",
              "priority": "MUST",
              "note": "Asked in 2023, 2024, 2025, 2026",
              "videos": [
                {
                  "title": "Dijkstra's Algorithm & Complexity — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=XB4MIexjvY0"
                },
                {
                  "title": "Dijkstra's Algorithm Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=Gd92jSu_cZk"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "daa-q7",
              "topicId": "daa-2-1",
              "year": "PYQ 2024 & 2025",
              "marks": 6,
              "question": "Differentiate between BFS and DFS. How do you show Queue/Stack updates at each step and identify Tree, Back, and Forward edges in DFS?",
              "solution": "1. Data Structure: BFS uses a FIFO Queue (explores level by level); DFS uses a LIFO Stack / recursion (explores as deep as possible before backtracking).\n2. Complexity (Adjacency List): Both take O(V + E).\n3. DFS Edge Classification (using discovery/finish timestamps):\n   - Tree Edge: leads to an unvisited (WHITE) vertex.\n   - Back Edge: leads to an ancestor currently in recursion stack (GRAY) -> indicates a cycle!\n   - Forward Edge: non-tree edge leading to a finished descendant (BLACK, d[u] < d[v]).\n   - Cross Edge: all other edges to finished vertices.",
              "videos": [
                {
                  "title": "BFS & DFS Graph Traversal (Queue/Stack) — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=N2P7w22tN9c"
                },
                {
                  "title": "BFS & DFS Step-by-Step Trace — Jenny's Lectures",
                  "url": "https://www.youtube.com/watch?v=vf-cxgUXcMk"
                }
              ]
            },
            {
              "id": "daa-q8",
              "topicId": "daa-2-3",
              "year": "PYQ 2024 & 2025",
              "marks": 4,
              "question": "Find the optimal solution for Fractional Knapsack with Capacity = 60, Weights = {5, 10, 20, 30, 40} and Profits = {30, 20, 100, 90, 160}.",
              "solution": "1. Compute Profit/Weight (p_i / w_i) ratios:\n   - Item 1: 30/5 = 6.0\n   - Item 2: 20/10 = 2.0\n   - Item 3: 100/20 = 5.0\n   - Item 4: 90/30 = 3.0\n   - Item 5: 160/40 = 4.0\n2. Sort descending by ratio: Item 1 (6.0), Item 3 (5.0), Item 5 (4.0), Item 4 (3.0), Item 2 (2.0).\n3. Fill Capacity = 60 greedily:\n   - Take full Item 1: wt = 5, rem = 55, profit = 30\n   - Take full Item 3: wt = 20, rem = 35, profit = 30 + 100 = 130\n   - Take 35/40 (= 7/8) of Item 5: wt = 35, rem = 0, profit = 130 + (35/40)*160 = 130 + 140 = 270.\n4. Maximum Optimal Profit = 270.",
              "videos": [
                {
                  "title": "Fractional Knapsack Problem (Greedy) — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=M79iHjAG1tg"
                },
                {
                  "title": "Fractional Knapsack Solved Example — Jenny's Lectures",
                  "url": "https://www.youtube.com/watch?v=xZfmHVi7FMg"
                }
              ]
            },
            {
              "id": "daa-q9",
              "topicId": "daa-2-4",
              "year": "PYQ 2024",
              "marks": 4,
              "question": "Schedule jobs to maximize profit: J1(d=5, p=200), J2(d=3, p=180), J3(d=3, p=190), J4(d=2, p=300), J5(d=4, p=120), J6(d=2, p=100). Find optimal schedule & max profit.",
              "solution": "1. Sort jobs by descending profit: J4(300, d=2), J1(200, d=5), J3(190, d=3), J2(180, d=3), J5(120, d=4), J6(100, d=2).\n2. Max deadline = 5 -> create 5 slots [1, 2, 3, 4, 5]. Assign each job to the latest free slot <= deadline:\n   - J4 (d=2) -> Slot 2\n   - J1 (d=5) -> Slot 5\n   - J3 (d=3) -> Slot 3\n   - J2 (d=3) -> Slot 3 full, Slot 2 full -> Slot 1\n   - J5 (d=4) -> Slot 4\n   - J6 (d=2) -> Slots 2 & 1 full -> Rejected!\n3. Optimal Schedule: [J2, J4, J3, J5, J1]. Not all jobs completed (J6 skipped).\n4. Maximum Profit = 180 + 300 + 190 + 120 + 200 = 990.",
              "videos": [
                {
                  "title": "Job Sequencing with Deadlines — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=Tpp7o0jQ-8w"
                }
              ]
            },
            {
              "id": "daa-q10",
              "topicId": "daa-2-5",
              "year": "PYQ 2025 & 2026",
              "marks": 6,
              "question": "Explain Prim's and Kruskal's algorithms for Minimum Cost Spanning Tree (MST) and compare their time complexities.",
              "solution": "1. Prim's Algorithm (Vertex-growing): Starts from an arbitrary root vertex S; repeatedly picks the minimum-weight edge connecting a visited vertex to an unvisited vertex until (V - 1) edges are added.\n   Complexity: O(E log V) with binary heap + adjacency list (or O(V^2) with matrix).\n2. Kruskal's Algorithm (Edge-sorting): Sorts all E edges in non-decreasing weight order; adds the smallest edge if it does not form a cycle (checked via Disjoint-Set UNION-FIND) until (V - 1) edges are chosen.\n   Complexity: O(E log E) = O(E log V).\n3. Use Prim's for dense graphs and Kruskal's for sparse graphs.",
              "videos": [
                {
                  "title": "Prim's & Kruskal's MST Algorithms — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=4ZlRH0eK-qQ"
                },
                {
                  "title": "Prim's Algorithm vs Kruskal's — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=_KX8GDvRzBc"
                }
              ]
            },
            {
              "id": "daa-q11",
              "topicId": "daa-2-6",
              "year": "PYQ 2025 & 2026",
              "marks": 6,
              "question": "Prove that the time complexity of Dijkstra's algorithm is O(E log V). Why does it fail on negative edge weights and how do we handle them?",
              "solution": "1. Complexity Proof (Adjacency List + Binary Min-Heap):\n   - Initialization of dist[] for V vertices: O(V).\n   - Each of V vertices is extracted via Extract-Min once -> V × O(log V) = O(V log V).\n   - Each directed edge (u, v) is relaxed at most once -> at most E Decrease-Key calls -> E × O(log V) = O(E log V).\n   - Total = O((V + E) log V) = O(E log V) for connected graphs.\n2. Negative Weights: Dijkstra greedily locks a vertex's distance when extracted; a later negative edge could shorten an already-settled vertex.\n3. Handling Negative Weights: Use Bellman-Ford (O(VE)) which relaxes all edges (V - 1) times and detects negative cycles on the V-th pass.",
              "videos": [
                {
                  "title": "Dijkstra's Algorithm & Complexity — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=XB4MIexjvY0"
                },
                {
                  "title": "Why Dijkstra Fails on Negative Weights — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=R3g2SSlyY_0"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-daa-m2-1",
              "year": "PYQ 2024 & 2026",
              "q": "Depth First Search (DFS) on a Binary Tree is equivalent to which tree traversal?",
              "options": [
                "Pre-order Traversal",
                "Level-order Traversal",
                "Reverse Breadth-order",
                "None of these"
              ],
              "ans": 0,
              "shortExp": "Standard DFS visits the current node first before recursively exploring its left and right subtrees (Pre-order).",
              "longExp": "Depth First Search explores as far down a branch as possible before backtracking. On a binary tree, when DFS starts at a node, it marks/processes the root immediately, then recursively plunges down the entire left subtree, and finally explores the right subtree (Root → Left → Right). This exact visit order is Pre-order Traversal. (In contrast, Breadth First Search / BFS uses a Queue to visit nodes level by level, which corresponds to Level-order Traversal.)"
            },
            {
              "id": "ga-daa-m2-2",
              "year": "PYQ 2024 & 2025",
              "q": "Which of the following is NOT true about a spanning tree of a connected undirected graph?",
              "options": [
                "It must contain all vertices of the graph",
                "It must be connected",
                "It cannot contain cycles",
                "It must be a minimum-weight subgraph"
              ],
              "ans": 3,
              "shortExp": "Any acyclic connected subgraph spanning all vertices is a spanning tree; minimum weight is only required for an MST.",
              "longExp": "A Spanning Tree T of a connected undirected graph G = (V, E) is defined by three properties: (1) it includes every vertex in V, (2) it is connected, and (3) it is acyclic (containing exactly |V| - 1 edges). A graph can have many different spanning trees (for a complete graph K_n, Cayley's formula gives n^(n-2) spanning trees). Only a Minimum Spanning Tree (MST)—found by Prim's or Kruskal's—adds the extra requirement that the sum of edge weights is minimized."
            },
            {
              "id": "ga-daa-m2-3",
              "year": "PYQ 2023 & 2026",
              "q": "Dijkstra's Algorithm CANNOT be reliably applied to:",
              "options": [
                "Directed weighted graphs",
                "Graphs having negative edge weights",
                "Unweighted graphs",
                "Undirected connected graphs"
              ],
              "ans": 1,
              "shortExp": "Dijkstra's greedy choice assumes path lengths never decrease when adding edges, so it fails with negative edge weights.",
              "longExp": "Dijkstra's algorithm extracts the unvisited vertex u with the smallest tentative distance from the priority queue and permanently finalizes dist[u]. This greedy assumption holds ONLY when all edge weights are non-negative (w >= 0), because any alternate detour through remaining vertices can only add >= 0 to their already-larger distances. If a negative edge exists downstream, a longer detour could later reduce dist[u] after u was already finalized, yielding an incorrect shortest path. For graphs with negative weights, Bellman-Ford (O(VE)) must be used."
            }
          ]
        },
        {
          "id": "daa-m3",
          "shortName": "Module III",
          "name": "Module III: Dynamic Programming & Network Flow",
          "prereqs": [
            "daa-1-4",
            "daa-2-6"
          ],
          "topics": [
            {
              "id": "daa-3-1",
              "title": "DP Fundamentals & Divide-and-Conquer vs DP",
              "priority": "HIGH",
              "note": "Asked in 2022, 2025, 2026",
              "videos": [
                {
                  "title": "Dynamic Programming Intro & Greedy vs DP — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=0BhhiQGDbEA"
                }
              ]
            },
            {
              "id": "daa-3-2",
              "title": "Floyd-Warshall All-Pairs Shortest Path",
              "priority": "MUST",
              "note": "Asked in 2023, 2024, 2026",
              "videos": [
                {
                  "title": "Floyd-Warshall All-Pairs Shortest Path — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=oNI0rf2P9gE"
                }
              ]
            },
            {
              "id": "daa-3-3",
              "title": "Bellman-Ford Single-Source Shortest Path (Negative Edges)",
              "priority": "HIGH",
              "note": "Asked in 2022, 2023, 2025",
              "videos": [
                {
                  "title": "Bellman-Ford Algorithm & Negative Cycles — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=SiI03wnREt4"
                }
              ]
            },
            {
              "id": "daa-3-4",
              "title": "Matrix Chain Multiplication (DP Table & Recursive Multiply)",
              "priority": "MUST",
              "note": "Identical dimensions A1(5×15)..A4(5×25) repeated in 2024 & 2025!",
              "videos": [
                {
                  "title": "Matrix Chain Multiplication (DP Table) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=prx1psByp7U"
                },
                {
                  "title": "Matrix Chain Multiplication Algorithm & Code — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=eKkXU3uu2zk"
                }
              ]
            },
            {
              "id": "daa-3-5",
              "title": "Travelling Salesperson Problem (DP)",
              "priority": "MED",
              "note": "Asked in 2022 + recurring MCQs",
              "videos": [
                {
                  "title": "Travelling Salesperson Problem (DP Formula) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=Q4zHb-Swzro"
                }
              ]
            },
            {
              "id": "daa-3-6",
              "title": "Ford-Fulkerson Max Flow & Max-Flow Min-Cut Theorem",
              "priority": "MUST",
              "note": "Asked EVERY SINGLE YEAR (2022–2026)!",
              "videos": [
                {
                  "title": "Ford-Fulkerson Max Flow Algorithm — Start Practicing",
                  "url": "https://www.youtube.com/watch?v=NwenwITjMys"
                },
                {
                  "title": "Ford-Fulkerson & Max-Flow Min-Cut — TutorialsPoint",
                  "url": "https://www.youtube.com/watch?v=Iwc3Uj4aaF4"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "daa-q12",
              "topicId": "daa-3-1",
              "year": "PYQ 2022 & 2025",
              "marks": 4,
              "question": "Define Dynamic Programming. How does it differ from Divide and Conquer?",
              "solution": "Dynamic Programming (DP) solves optimization problems exhibiting (1) Optimal Substructure and (2) Overlapping Subproblems by storing subproblem solutions (memoization/tabulation) so each is computed only once.\n\nDifferences from Divide & Conquer:\n- Subproblems: D&C splits into INDEPENDENT subproblems; DP solves OVERLAPPING subproblems.\n- Approach: D&C is usually Top-Down recursive; DP is typically Bottom-Up tabulation.\n- Efficiency: D&C recomputes repeated subproblems; DP caches results in a table (trading space for time).",
              "videos": [
                {
                  "title": "Dynamic Programming Intro & Greedy vs DP — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=0BhhiQGDbEA"
                }
              ]
            },
            {
              "id": "daa-q13",
              "topicId": "daa-3-2",
              "year": "PYQ 2023, 2024 & 2026",
              "marks": 6,
              "question": "Explain the Floyd-Warshall recurrence relation, show how D^(k) matrices are updated for k = 1..V, and justify its O(V^3) time complexity.",
              "solution": "1. Recurrence: D^(k)[i][j] = min( D^(k-1)[i][j],  D^(k-1)[i][k] + D^(k-1)[k][j] ).\n   Here D^(0) is the adjacency weight matrix (0 on diagonal, ∞ if no direct edge).\n2. For each intermediate vertex k = 1..V, check every pair (i, j) to see if routing through k gives a shorter path.\n3. Predecessor update: if path through k is shorter, set Π^(k)[i][j] = Π^(k-1)[k][j].\n4. Time Complexity: 3 nested loops (k, i, j each running 1..V) with O(1) work inside => Θ(V^3). Space: Θ(V^2).",
              "videos": [
                {
                  "title": "Floyd-Warshall All-Pairs Shortest Path — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=oNI0rf2P9gE"
                }
              ]
            },
            {
              "id": "daa-q14",
              "topicId": "daa-3-3",
              "year": "PYQ 2022 & 2025",
              "marks": 6,
              "question": "Trace the Bellman-Ford algorithm passes on a directed graph with negative edges and explain how it detects a negative-weight cycle.",
              "solution": "1. Initialize dist[s] = 0, dist[v] = ∞ for all v != s.\n2. Repeat (V - 1) passes: for every edge (u, v) with weight w, if dist[u] + w < dist[v], update dist[v] = dist[u] + w.\n   (Why V - 1? Any simple shortest path has at most V - 1 edges.)\n3. Pass V (Cycle Detection): Iterate over all edges (u, v) one extra time. If any edge still satisfies dist[u] + w < dist[v], a reachable NEGATIVE-WEIGHT CYCLE exists!\n4. Time Complexity: O(V · E).",
              "videos": [
                {
                  "title": "Bellman-Ford Algorithm & Negative Cycles — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=SiI03wnREt4"
                }
              ]
            },
            {
              "id": "daa-q15",
              "topicId": "daa-3-4",
              "year": "PYQ 2024 & 2025",
              "marks": 7,
              "question": "Find the minimum number of scalar multiplications for A1(5×15), A2(15×10), A3(10×5), A4(5×25), and write recursive MATRIX-CHAIN-MULTIPLY(A, s, i, j).",
              "solution": "Dimension array p = [5, 15, 10, 5, 25]. m[i, i] = 0.\n1. Chain length l = 2:\n   - m[1,2] = 5×15×10 = 750 (s=1)\n   - m[2,3] = 15×10×5 = 750 (s=2)\n   - m[3,4] = 10×5×25 = 1250 (s=3)\n2. Chain length l = 3:\n   - m[1,3] = min(m[1,1]+m[2,3]+5·15·5 = 1125, m[1,2]+m[3,3]+5·10·5 = 1000) = 1000 (s=2)\n   - m[2,4] = min(m[2,2]+m[3,4]+15·10·25 = 5000, m[2,3]+m[4,4]+15·5·25 = 2625) = 2625 (s=3)\n3. Chain length l = 4:\n   - k=1: 0 + 2625 + 5·15·25 = 4500\n   - k=2: 750 + 1250 + 5·10·25 = 3250\n   - k=3: 1000 + 0 + 5·5·25 = 1625  <-- MINIMUM!\n4. Answer: Minimum scalar multiplications = 1,625 with parenthesization (((A1 A2) A3) A4).\n\nRecursive Algorithm:\nMATRIX-CHAIN-MULTIPLY(A, s, i, j):\n  if i == j: return A[i]\n  X = MATRIX-CHAIN-MULTIPLY(A, s, i, s[i,j])\n  Y = MATRIX-CHAIN-MULTIPLY(A, s, s[i,j]+1, j)\n  return MULTIPLY(X, Y)",
              "videos": [
                {
                  "title": "Matrix Chain Multiplication (DP Table) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=prx1psByp7U"
                },
                {
                  "title": "Matrix Chain Multiplication Algorithm & Code — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=eKkXU3uu2zk"
                }
              ]
            },
            {
              "id": "daa-q16",
              "topicId": "daa-3-6",
              "year": "PYQ 2023 & 2026",
              "marks": 6,
              "question": "Find the Maximum Flow using Ford-Fulkerson (Source=0, Sink=5: 0→1:16, 0→2:13, 1→2:10, 2→1:4, 1→3:12, 3→2:9, 2→4:14, 4→3:7, 3→5:20, 4→5:4) and state the Min-Cut.",
              "solution": "Start with flow f = 0:\n1. Path 1: 0 → 1 → 3 → 5 | Bottleneck = min(16, 12, 20) = 12. (Total Flow = 12)\n2. Path 2: 0 → 2 → 4 → 5 | Bottleneck = min(13, 14, 4) = 4.  (Total Flow = 16)\n3. Path 3: 0 → 2 → 4 → 3 → 5 | Bottleneck = min(9, 10, 7, 8) = 7. (Total Flow = 23)\n4. Residual graph check: Vertices reachable from 0 are S = {0, 1, 2, 4}; unreachable T = {3, 5}. No more augmenting paths!\n5. Maximum Flow = 23.\n6. Min-Cut edges (S → T): (1→3 cap 12), (4→3 cap 7), (4→5 cap 4) => Cut Capacity = 12 + 7 + 4 = 23 (Matches Max-Flow Min-Cut Theorem!).",
              "videos": [
                {
                  "title": "Ford-Fulkerson Max Flow Algorithm — Start Practicing",
                  "url": "https://www.youtube.com/watch?v=NwenwITjMys"
                },
                {
                  "title": "Ford-Fulkerson & Max-Flow Min-Cut — TutorialsPoint",
                  "url": "https://www.youtube.com/watch?v=Iwc3Uj4aaF4"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-daa-m3-1",
              "year": "PYQ 2024 & 2025",
              "q": "Which of the following problems is classically solved using Dynamic Programming?",
              "options": [
                "Longest Common Subsequence (LCS)",
                "Fractional Knapsack Problem",
                "Activity Selection Problem",
                "Depth First Search"
              ],
              "ans": 0,
              "shortExp": "LCS has overlapping subproblems and optimal substructure, making it a classic O(mn) Dynamic Programming problem.",
              "longExp": "Dynamic Programming is used when a problem exhibits both Optimal Substructure AND Overlapping Subproblems. Longest Common Subsequence (LCS) breaks two strings into prefixes whose subproblems repeat heavily, so filling a 2D DP table avoids exponential recomputation and solves it in O(m·n) time. By contrast, Fractional Knapsack and Activity Selection possess the Greedy Choice Property (solved in O(n log n) via Greedy), and DFS is a graph traversal technique."
            },
            {
              "id": "ga-daa-m3-2",
              "year": "PYQ 2023 & 2026",
              "q": "What is the time complexity of the Floyd-Warshall algorithm for All-Pairs Shortest Path on G(V, E)?",
              "options": [
                "O(V³)",
                "O(E log V)",
                "O(V log V)",
                "O(E·V)"
              ],
              "ans": 0,
              "shortExp": "Floyd-Warshall uses three nested loops over all V vertices (k, i, j), yielding Θ(V³) time complexity.",
              "longExp": "Floyd-Warshall computes shortest paths between every pair (i, j) by progressively allowing vertices {1, 2, ..., k} as intermediate nodes using the DP recurrence D^(k)[i][j] = min(D^(k-1)[i][j], D^(k-1)[i][k] + D^(k-1)[k][j]). Because there are V outer iterations for k, and inside each k we update an entire V × V matrix (i = 1..V, j = 1..V) with O(1) work per cell, the total running time is strictly Θ(V³) regardless of edge count E."
            },
            {
              "id": "ga-daa-m3-3",
              "year": "PYQ 2026",
              "q": "What is the Bellman-Ford algorithm used for in Dynamic Programming?",
              "options": [
                "Finding the shortest path in a weighted graph (including negative edges)",
                "Finding the maximum flow in a network",
                "Solving Matrix Chain Multiplication",
                "Solving Longest Common Subsequence"
              ],
              "ans": 0,
              "shortExp": "Bellman-Ford computes single-source shortest paths in weighted graphs even when negative edge weights exist.",
              "longExp": "Bellman-Ford is a dynamic programming algorithm for the Single-Source Shortest Path (SSSP) problem. It relaxes every edge in the graph (|V| - 1) times—guaranteeing shortest paths of length at most |V| - 1 edges even with negative edge weights. Running one extra |V|-th pass detects reachable negative-weight cycles if any distance still decreases. (Max flow uses Ford-Fulkerson, not Bellman-Ford.)"
            }
          ]
        },
        {
          "id": "daa-m4",
          "shortName": "Module IV",
          "name": "Module IV: Backtracking, Branch & Bound, NP & Approximation",
          "prereqs": [
            "daa-2-1",
            "daa-3-1"
          ],
          "topics": [
            {
              "id": "daa-4-1",
              "title": "Backtracking Concepts, Pruning & 4/8-Queens Problem",
              "priority": "MUST",
              "note": "Asked in 2022–2026",
              "videos": [
                {
                  "title": "N-Queens Problem using Backtracking — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=xFv_Hl4B83A"
                }
              ]
            },
            {
              "id": "daa-4-2",
              "title": "Graph Coloring (m-Coloring Algorithm & State Space Tree)",
              "priority": "HIGH",
              "note": "Asked in 2023, 2025, 2026",
              "videos": [
                {
                  "title": "Graph Coloring (m-Coloring) Backtracking — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=052VkKhIaQ4"
                },
                {
                  "title": "m-Coloring Problem State Space Tree — THE GATEHUB",
                  "url": "https://www.youtube.com/watch?v=FunWLjE9Plw"
                }
              ]
            },
            {
              "id": "daa-4-3",
              "title": "Branch and Bound & 15-Puzzle Problem (LC Search)",
              "priority": "MED",
              "note": "Long question in 2022 + Priority Queue MCQ (2024–2026)",
              "videos": [
                {
                  "title": "Branch and Bound Introduction (LC/FIFO/LIFO) — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=3RBNPc0_Q6g"
                },
                {
                  "title": "Heuristic Search / Puzzle State Space — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=nmWGhb9E4es"
                }
              ]
            },
            {
              "id": "daa-4-4",
              "title": "P, NP, NP-Hard, NP-Complete, Cook's Theorem, SAT & Clique",
              "priority": "MUST",
              "note": "Asked EVERY SINGLE YEAR (2022–2026)",
              "videos": [
                {
                  "title": "P, NP, NP-Hard & NP-Complete — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=e2cF8a5aAhE"
                },
                {
                  "title": "Non-Deterministic Algorithms & NP-Complete — Trouble-Free",
                  "url": "https://www.youtube.com/watch?v=valpD5Jx7aw"
                }
              ]
            },
            {
              "id": "daa-4-5",
              "title": "Approximation Algorithms, Ratio, PTAS & 2-Approx TSP",
              "priority": "MUST",
              "note": "Asked in 2023, 2024, 2025, 2026",
              "videos": [
                {
                  "title": "Approximation Algorithms, Ratio & PTAS — Sagar Choudhary",
                  "url": "https://www.youtube.com/watch?v=P6ZdRXm_lRY"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "daa-q17",
              "topicId": "daa-4-1",
              "year": "PYQ 2024 & 2025",
              "marks": 7,
              "question": "Explain Backtracking and Pruning. Solve the 4-Queens problem using a State Space Tree and explain the Bounding Condition for N-Queens.",
              "solution": "1. Backtracking builds a solution incrementally in a DFS state-space tree and undoes ('backtracks') whenever a partial choice violates constraints (pruning dead subtrees).\n2. Bounding Function for N-Queens (queen k placed at column x[k]):\n   For all previous rows j < k: x[j] != x[k] (same column) AND |x[j] - x[k]| != |j - k| (same diagonal).\n3. Valid 4-Queens Solutions (column index per row 1..4):\n   - Solution 1: (2, 4, 1, 3)\n   - Solution 2: (3, 1, 4, 2).\n   (8-Queens has 92 distinct solutions using the exact same recursive constraint check.)",
              "videos": [
                {
                  "title": "N-Queens Problem using Backtracking — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=xFv_Hl4B83A"
                }
              ]
            },
            {
              "id": "daa-q18",
              "topicId": "daa-4-2",
              "year": "PYQ 2025 & 2026",
              "marks": 6,
              "question": "Write the backtracking algorithm to find all m-colorings of a graph with n vertices.",
              "solution": "Algorithm mColoring(k):\n  repeat:\n    NextValue(k) // assigns next legal color 1..m to x[k]\n    if x[k] == 0: return // no valid color -> backtrack\n    if k == n: print(x[1..n])\n    else: mColoring(k + 1)\n\nNextValue(k):\n  repeat:\n    x[k] = (x[k] + 1) mod (m + 1)\n    if x[k] == 0: return\n    check all j = 1..n: if G[k][j] == 1 and x[k] == x[j], break\n    if no conflict found: return\nTime Complexity: O(n · m^n).",
              "videos": [
                {
                  "title": "Graph Coloring (m-Coloring) Backtracking — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=052VkKhIaQ4"
                },
                {
                  "title": "m-Coloring Problem State Space Tree — THE GATEHUB",
                  "url": "https://www.youtube.com/watch?v=FunWLjE9Plw"
                }
              ]
            },
            {
              "id": "daa-q19",
              "topicId": "daa-4-4",
              "year": "PYQ 2023, 2024 & 2026",
              "marks": 6,
              "question": "Define P, NP, NP-Complete, and NP-Hard. Explain Cook's Theorem & the significance of SAT, and write a non-deterministic algorithm for CLIQUE.",
              "solution": "1. P: Decision problems solvable in deterministic polynomial time.\n2. NP: Decision problems whose YES-certificate is verifiable in polynomial time.\n3. NP-Hard: Every problem in NP reduces to it in polynomial time (not necessarily in NP).\n4. NP-Complete: Both in NP AND NP-Hard.\n5. Cook's Theorem & SAT: Proved Boolean Satisfiability (SAT) is the FIRST NP-Complete problem -> to prove any new problem X ∈ NP is NP-Complete, just reduce SAT (or another NPC problem) to X in poly time.\n6. Non-Deterministic CLIQUE(G, k):\n   - Choice phase: Pick k distinct vertices S = {v1..vk} using Choice().\n   - Verification phase: Check if every pair (u, v) in S has an edge in G (takes O(k^2)). If yes, Success(); else Failure().",
              "videos": [
                {
                  "title": "P, NP, NP-Hard & NP-Complete — Abdul Bari",
                  "url": "https://www.youtube.com/watch?v=e2cF8a5aAhE"
                },
                {
                  "title": "Non-Deterministic Algorithms & NP-Complete — Trouble-Free",
                  "url": "https://www.youtube.com/watch?v=valpD5Jx7aw"
                }
              ]
            },
            {
              "id": "daa-q20",
              "topicId": "daa-4-5",
              "year": "PYQ 2023, 2024, 2025 & 2026",
              "marks": 4,
              "question": "Explain Approximation Ratio, PTAS, and FPTAS. Outline the 2-Approximation algorithm for Metric TSP.",
              "solution": "1. Approximation Ratio ρ(n): max(C / C*, C* / C) <= ρ(n), where C is approx cost and C* is optimal cost.\n2. PTAS (Polynomial-Time Approximation Scheme): Takes input + ε > 0, returns (1+ε)-approx in time polynomial in n (e.g., O(n^(1/ε))).\n3. FPTAS: Polynomial in BOTH n and (1/ε).\n4. 2-Approximation for Metric TSP:\n   - Compute an MST T of G using Prim's/Kruskal's.\n   - Perform a Pre-order DFS walk of T to list vertices; shortcut repeated vertices to form a Hamiltonian cycle H.\n   - Since MST cost <= C* and triangle inequality holds, Cost(H) <= 2·Cost(T) <= 2·C*.",
              "videos": [
                {
                  "title": "Approximation Algorithms, Ratio & PTAS — Sagar Choudhary",
                  "url": "https://www.youtube.com/watch?v=P6ZdRXm_lRY"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-daa-m4-1",
              "year": "PYQ 2024, 2025 & 2026",
              "q": "Which data structure is most suitable for implementing the Best-First (Least-Cost) Branch and Bound strategy?",
              "options": [
                "Stack",
                "Queue",
                "Priority Queue",
                "Linked List"
              ],
              "ans": 2,
              "shortExp": "Best-First / Least-Cost Branch & Bound always expands the live node with the best bound, which requires a Priority Queue.",
              "longExp": "Branch and Bound explores a state-space tree using three node-selection strategies: (1) FIFO Branch & Bound uses a Queue (BFS-like), (2) LIFO Branch & Bound uses a Stack (DFS-like), and (3) Least-Cost / Best-First Branch & Bound computes a lower/upper cost bound ĉ(x) for each live node and always expands the most promising node next. Extracting the minimum (or maximum) bound node efficiently requires a Priority Queue (Min-Heap or Max-Heap)."
            },
            {
              "id": "ga-daa-m4-2",
              "year": "PYQ 2022 & 2024",
              "q": "Which statement about NP-Complete and NP-Hard problems is TRUE?",
              "options": [
                "All NP-Hard problems are NP-Complete",
                "All NP-Complete problems are NP-Hard",
                "NP-Complete problems can always be solved in polynomial time",
                "Backtracking solves all NP-Complete problems in polynomial time"
              ],
              "ans": 1,
              "shortExp": "By definition, NP-Complete = NP ∩ NP-Hard, so every NP-Complete problem is automatically NP-Hard.",
              "longExp": "Complexity classes relate as follows: P ⊆ NP. A problem X is NP-Hard if every problem in NP reduces to X in polynomial time (X doesn't even need to be in NP—e.g., the undecidable Halting Problem is NP-Hard but NOT in NP). A problem is NP-Complete if and only if it is BOTH in NP (solution verifiable in poly time) AND NP-Hard. Therefore, ALL NP-Complete problems are NP-Hard, whereas NOT all NP-Hard problems are NP-Complete."
            },
            {
              "id": "ga-daa-m4-3",
              "year": "PYQ 2024 & 2025",
              "q": "In the N-Queens backtracking problem, how many queens must be placed on an N × N chessboard so that no two attack each other?",
              "options": [
                "N",
                "N - 1",
                "2N - 1",
                "2N"
              ],
              "ans": 0,
              "shortExp": "Exactly N queens must be placed—one in each row and one in each column—with no shared diagonals.",
              "longExp": "In the N-Queens problem, since a queen attacks every square in its entire row and column, at most ONE queen can occupy any row (and at most one per column). Thus placing the maximum non-attacking set on an N × N board requires placing exactly N queens (e.g., 4 queens on 4×4, 8 queens on 8×8) while ensuring no two share a row, column, or diagonal (|row_i - row_j| ≠ |col_i - col_j|)."
            }
          ]
        }
      ],
      "pyqAnalysis": {
        "yearsCovered": "2022, 2023, 2024, 2025, 2026 (5 Papers)",
        "exactRepeats": [
          "Heapsort on L = {81, 89, 9, 11, 14, 76, 54, 22} — repeated verbatim in 2024 & 2026",
          "Fractional Knapsack (Capacity 60, W={5,10,20,30,40}, P={30,20,100,90,160}) — repeated in 2024 & 2025",
          "Matrix Chain Multiplication A1(5×15)..A4(5×25) + MATRIX-CHAIN-MULTIPLY — repeated in 2024 & 2025",
          "Frequency Count Method on n = 2^(2^k) loop + P(n)=O(n^m) proof — repeated in 2024 & 2025",
          "Ford-Fulkerson Max Flow on Source=0, Sink=5 (capacities 16,13,12,14,20...) — repeated in 2023 & 2026",
          "Dijkstra O(E log V) proof (2025 & 2026), Stable/In-place Sort (2025 & 2026), SAT & PTAS (2024–2026)"
        ],
        "canAvoid": [
          "Bidirectional Search (0 descriptive questions in 5 years)",
          "UNION-FIND & Comparison Sort Lower Bound Proof (rarely asked)",
          "Deep 15-Puzzle B&B proofs (just know Priority Queue is used for Best-First / LC Branch & Bound)"
        ]
      },
      "playlists": [
        {
          "title": "Algorithms Full Course — Abdul Bari",
          "url": "https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O",
          "note": "Gold standard for DAA"
        },
        {
          "title": "Design & Analysis of Algorithms — Neso Academy",
          "url": "https://www.youtube.com/playlist?list=PLBlnK6fEyqRhoF3cPp0mgOZPuXeu84nAd",
          "note": "Great conceptual clarity"
        }
      ],
      "videos": [
        {
          "id": "daa-v1",
          "mod": "Mod I",
          "title": "Asymptotic Notations (Big-O, Omega, Theta)",
          "channel": "Abdul Bari",
          "dur": "16 min",
          "url": "https://www.youtube.com/watch?v=A03oI0znAoc"
        },
        {
          "id": "daa-v2",
          "mod": "Mod I",
          "title": "Master Theorem (Dividing Functions)",
          "channel": "Abdul Bari",
          "dur": "17 min",
          "url": "https://www.youtube.com/watch?v=OynWkEj0S-s"
        },
        {
          "id": "daa-v3",
          "mod": "Mod I",
          "title": "Merge Sort & QuickSort Analysis",
          "channel": "Abdul Bari",
          "dur": "20 min",
          "url": "https://www.youtube.com/watch?v=mB5HXBb_HY8"
        },
        {
          "id": "daa-v4",
          "mod": "Mod I",
          "title": "Strassen's Matrix Multiplication",
          "channel": "Abdul Bari",
          "dur": "24 min",
          "url": "https://www.youtube.com/watch?v=0oJyNmEbS4w"
        },
        {
          "id": "daa-v5",
          "mod": "Mod I",
          "title": "Heap Sort with Example (Heapify)",
          "channel": "Gate Smashers",
          "dur": "14 min",
          "url": "https://www.youtube.com/watch?v=nJ6FdAIr_6g"
        },
        {
          "id": "daa-v6",
          "mod": "Mod II",
          "title": "BFS & DFS Graph Traversal (Queue/Stack)",
          "channel": "Gate Smashers",
          "dur": "11 min",
          "url": "https://www.youtube.com/watch?v=N2P7w22tN9c"
        },
        {
          "id": "daa-v7",
          "mod": "Mod II",
          "title": "Fractional Knapsack Problem (Greedy)",
          "channel": "Gate Smashers",
          "dur": "12 min",
          "url": "https://www.youtube.com/watch?v=M79iHjAG1tg"
        },
        {
          "id": "daa-v8",
          "mod": "Mod II",
          "title": "Job Sequencing with Deadlines",
          "channel": "Gate Smashers",
          "dur": "11 min",
          "url": "https://www.youtube.com/watch?v=Tpp7o0jQ-8w"
        },
        {
          "id": "daa-v9",
          "mod": "Mod II",
          "title": "Prim's & Kruskal's MST Algorithms",
          "channel": "Abdul Bari",
          "dur": "20 min",
          "url": "https://www.youtube.com/watch?v=4ZlRH0eK-qQ"
        },
        {
          "id": "daa-v10",
          "mod": "Mod II",
          "title": "Dijkstra's Algorithm & Complexity",
          "channel": "Abdul Bari",
          "dur": "19 min",
          "url": "https://www.youtube.com/watch?v=XB4MIexjvY0"
        },
        {
          "id": "daa-v11",
          "mod": "Mod III",
          "title": "Floyd-Warshall All-Pairs Shortest Path",
          "channel": "Abdul Bari",
          "dur": "14 min",
          "url": "https://www.youtube.com/watch?v=oNI0rf2P9gE"
        },
        {
          "id": "daa-v12",
          "mod": "Mod III",
          "title": "Bellman-Ford Algorithm",
          "channel": "Gate Smashers",
          "dur": "17 min",
          "url": "https://www.youtube.com/watch?v=SiI03wnREt4"
        },
        {
          "id": "daa-v13",
          "mod": "Mod III",
          "title": "Matrix Chain Multiplication (DP Table)",
          "channel": "Abdul Bari",
          "dur": "23 min",
          "url": "https://www.youtube.com/watch?v=prx1psByp7U"
        },
        {
          "id": "daa-v14",
          "mod": "Mod III",
          "title": "Ford-Fulkerson Max Flow Algorithm",
          "channel": "Start Practicing",
          "dur": "18 min",
          "url": "https://www.youtube.com/watch?v=NwenwITjMys"
        },
        {
          "id": "daa-v15",
          "mod": "Mod IV",
          "title": "N-Queens & Graph Coloring Backtracking",
          "channel": "Abdul Bari",
          "dur": "14 min",
          "url": "https://www.youtube.com/watch?v=xFv_Hl4B83A"
        },
        {
          "id": "daa-v16",
          "mod": "Mod IV",
          "title": "P, NP, NP-Hard & NP-Complete",
          "channel": "Abdul Bari",
          "dur": "32 min",
          "url": "https://www.youtube.com/watch?v=e2cF8a5aAhE"
        },
        {
          "id": "daa-v17",
          "mod": "Mod IV",
          "title": "Approximation Algorithms & PTAS",
          "channel": "Sagar Choudhary",
          "dur": "11 min",
          "url": "https://www.youtube.com/watch?v=P6ZdRXm_lRY"
        }
      ],
      "formulas": [
        {
          "title": "Master Theorem: T(n) = aT(n/b) + f(n)",
          "expr": "Let c = log_b(a).\nCase 1: f(n) = O(n^(c-ε))  =>  T(n) = Θ(n^c)\nCase 2: f(n) = Θ(n^c · log^k n)  =>  T(n) = Θ(n^c · log^(k+1) n)\nCase 3: f(n) = Ω(n^(c+ε)) & regularity  =>  T(n) = Θ(f(n))"
        },
        {
          "title": "Key Algorithm Complexities",
          "expr": "Merge Sort: O(n log n) time, O(n) aux space (Stable)\nQuick Sort: O(n log n) avg, O(n²) worst, O(log n)–O(n) stack (In-place)\nHeap Sort: O(n log n) always, O(1) aux space (In-place, Unstable)\nStrassen's: T(n) = 7T(n/2) + O(n²) => O(n^2.81)\nDijkstra: O(E log V) | Bellman-Ford: O(VE) | Floyd-Warshall: O(V³) | MCM: O(n³)"
        },
        {
          "title": "Max-Flow Min-Cut Theorem",
          "expr": "Maximum value of an s–t flow == Minimum capacity over all s–t cuts.\nFord-Fulkerson (Edmonds-Karp): O(V · E²)."
        }
      ]
    },
    {
      "id": "cbs2202",
      "code": "CBS2202",
      "short": "COA",
      "name": "Computer Organization and Architecture",
      "icon": "🖥️",
      "credits": 3,
      "examPattern": "60 Marks | 2.5 hrs | Group A (12×1) + 4 from Groups B–E (12 marks each)",
      "compiledPdf": "CBS2202_COA_Syllabus_and_PYQs_2022_to_2026.pdf",
      "prereqTopics": [
        {
          "id": "coa-p-1",
          "title": "Prerequisite: Binary Arithmetic, 2's Complement & Half/Full Adders",
          "note": "Needed before CLA, Booth Multiplication & Restoring Division",
          "videos": [
            {
              "title": "Serial / Ripple Carry Adder Circuit — Engineering Funda",
              "url": "https://www.youtube.com/watch?v=P3sFA9FenGc"
            },
            {
              "title": "Floating Point Representation — Gate Smashers",
              "url": "https://www.youtube.com/watch?v=4gNs7B4ZTjc"
            }
          ]
        },
        {
          "id": "coa-p-2",
          "title": "Prerequisite: Basic CPU Registers, Common Bus & Instruction Cycle",
          "note": "Needed before Cache Mapping, Pipelining & Control Unit",
          "videos": [
            {
              "title": "Instruction Cycle Detailed Steps — Engineering Funda",
              "url": "https://www.youtube.com/watch?v=cO-H3tDqvXM"
            },
            {
              "title": "Instruction Formats Explained — Gate Smashers",
              "url": "https://www.youtube.com/watch?v=WAO_W6Hpzyk"
            }
          ]
        }
      ],
      "modules": [
        {
          "id": "coa-m1",
          "shortName": "Module I",
          "name": "Module I: Instructions, Addressing Modes & Computer Arithmetic",
          "prereqs": [
            "coa-p-1"
          ],
          "topics": [
            {
              "id": "coa-1-1",
              "title": "Computer Organization vs Architecture, Von Neumann & Harvard",
              "priority": "MED",
              "note": "Asked in 2026 Group B",
              "videos": [
                {
                  "title": "Instruction Formats Explained — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=WAO_W6Hpzyk"
                },
                {
                  "title": "Instruction Cycle Detailed Steps — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=cO-H3tDqvXM"
                }
              ]
            },
            {
              "id": "coa-1-2",
              "title": "0-, 1-, 2-, 3-Address Instruction Formats (Expression Evaluation)",
              "priority": "MUST",
              "note": "Repeated verbatim in 2023 & 2025; also 2022, 2024",
              "videos": [
                {
                  "title": "0-, 1-, 2-, 3-Address Instruction Solved Example — Shanu Kuttan",
                  "url": "https://www.youtube.com/watch?v=u0Y5lbe8_vU"
                },
                {
                  "title": "3/2/1/0-Address Expression Evaluation — Sudhakar Atchala",
                  "url": "https://www.youtube.com/watch?v=icFfxkg1p4o"
                }
              ]
            },
            {
              "id": "coa-1-3",
              "title": "Addressing Modes (Immediate, Direct, Indirect, Indexed, Auto-Inc)",
              "priority": "MUST",
              "note": "Heavy in MCQs every year + Group B in 2025 & 2026",
              "videos": [
                {
                  "title": "Instruction Formats Explained — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=WAO_W6Hpzyk"
                }
              ]
            },
            {
              "id": "coa-1-4",
              "title": "Carry Look-Ahead Adder (CLA), Serial/Ripple Adder & ALU Design",
              "priority": "MUST",
              "note": "Asked in 2022, 2023, 2025, 2026",
              "videos": [
                {
                  "title": "Carry Look-Ahead Adder (CLA) Design — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=B7SRkNyaauQ"
                },
                {
                  "title": "Serial / Ripple Carry Adder Circuit — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=P3sFA9FenGc"
                }
              ]
            },
            {
              "id": "coa-1-5",
              "title": "Booth's Multiplication & Restoring Division Algorithms",
              "priority": "MUST",
              "note": "Asked in 2022, 2024, 2026 + MCQs every year",
              "videos": [
                {
                  "title": "Booth's Multiplication Algorithm Solved — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=4zFd3zZlguY"
                },
                {
                  "title": "Restoring Division Algorithm & Flowchart — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=Ek-Ea2NnjeQ"
                }
              ]
            },
            {
              "id": "coa-1-6",
              "title": "Floating Point Representation & Huffman / Op-Code Expansion",
              "priority": "MED",
              "note": "Asked in 2024",
              "videos": [
                {
                  "title": "Floating Point Representation — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=4gNs7B4ZTjc"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "coa-q1",
              "topicId": "coa-1-2",
              "year": "PYQ 2023 & 2025",
              "marks": 12,
              "question": "Evaluate X = ((A + B) * (C + D)) / (E * (F - G)) using (i) 3-address, (ii) 2-address, (iii) 1-address, and (iv) 0-address instructions.",
              "solution": "(i) 3-Address:\n  ADD R1, A, B  |  ADD R2, C, D  |  MUL R1, R1, R2\n  SUB R3, F, G  |  MUL R3, E, R3 |  DIV X, R1, R3\n\n(ii) 2-Address:\n  MOV R1, A; ADD R1, B; MOV R2, C; ADD R2, D; MUL R1, R2\n  MOV R3, F; SUB R3, G; MUL R3, E; DIV R1, R3; MOV X, R1\n\n(iii) 1-Address (Accumulator AC):\n  LOAD F; SUB G; MUL E; STORE T1\n  LOAD A; ADD B; STORE T2; LOAD C; ADD D; MUL T2; DIV T1; STORE X\n\n(iv) 0-Address (Stack — Postfix: A B + C D + * E F G - * /):\n  PUSH A; PUSH B; ADD; PUSH C; PUSH D; ADD; MUL\n  PUSH E; PUSH F; PUSH G; SUB; MUL; DIV; POP X",
              "videos": [
                {
                  "title": "0-, 1-, 2-, 3-Address Instruction Solved Example — Shanu Kuttan",
                  "url": "https://www.youtube.com/watch?v=u0Y5lbe8_vU"
                },
                {
                  "title": "3/2/1/0-Address Expression Evaluation — Sudhakar Atchala",
                  "url": "https://www.youtube.com/watch?v=icFfxkg1p4o"
                }
              ]
            },
            {
              "id": "coa-q2",
              "topicId": "coa-1-4",
              "year": "PYQ 2022 & 2023",
              "marks": 6,
              "question": "Prove that in a 4-bit Carry Look-Ahead Adder (CLA), every carry C1..C4 depends ONLY on C0 (and inputs A, B). State CLA vs RCA advantages.",
              "solution": "Define Generate G_i = A_i · B_i and Propagate P_i = A_i ⊕ B_i.\nCarry recurrence: C_(i+1) = G_i + P_i · C_i.\nExpanding recursively:\n  C1 = G0 + P0·C0\n  C2 = G1 + P1·G0 + P1·P0·C0\n  C3 = G2 + P2·G1 + P2·P1·G0 + P2·P1·P0·C0\n  C4 = G3 + P3·G2 + P3·P2·G1 + P3·P2·P1·G0 + P3·P2·P1·P0·C0\nAll carries are computed in parallel in O(1) gate delay (~2-level AND-OR) instead of O(n) ripple delay in RCA! Trade-off: Higher gate count & fan-in complexity.",
              "videos": [
                {
                  "title": "Carry Look-Ahead Adder (CLA) Design — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=B7SRkNyaauQ"
                },
                {
                  "title": "Serial / Ripple Carry Adder Circuit — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=P3sFA9FenGc"
                }
              ]
            },
            {
              "id": "coa-q3",
              "topicId": "coa-1-5",
              "year": "PYQ 2022 & 2026",
              "marks": 6,
              "question": "Perform Restoring Division Algorithm to divide 15 by 3 (4-bit unsigned: Q = 1111, M = 00011).",
              "solution": "Init: A = 00000 (5 bits), Q = 1111, M = 00011, -M = 11101, count = 4.\n- Step 1: Shift left AQ -> A=00001, Q=111_; A=A-M=11110 (<0) -> Restore A=00001, Q0=0 (Q=1110).\n- Step 2: Shift left AQ -> A=00011, Q=110_; A=A-M=00000 (>=0) -> Keep A=00000, Q0=1 (Q=1101).\n- Step 3: Shift left AQ -> A=00001, Q=101_; A=A-M=11110 (<0) -> Restore A=00001, Q0=0 (Q=1010).\n- Step 4: Shift left AQ -> A=00011, Q=010_; A=A-M=00000 (>=0) -> Keep A=00000, Q0=1 (Q=0101).\nFinal Result: Quotient Q = 0101 (5), Remainder A = 00000 (0). Check: 15 / 3 = 5 R 0!",
              "videos": [
                {
                  "title": "Restoring Division Algorithm & Flowchart — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=Ek-Ea2NnjeQ"
                },
                {
                  "title": "Booth's Multiplication Algorithm Solved — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=4zFd3zZlguY"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-coa-m1-1",
              "year": "PYQ 2024 & 2025",
              "q": "In Booth's Multiplication Algorithm, after initialization, which bits (in proper sequence) are inspected in each step?",
              "options": [
                "Q_(n+1) Q_n",
                "Q_(n-1) Q_n",
                "Q_n Q_(n-1)",
                "Q_n Q_(n+1)"
              ],
              "ans": 2,
              "shortExp": "Booth's algorithm inspects the pair (Q_n, Q_(n-1))—the LSB of Q and the extra bit Q_(-1)—to decide add, subtract, or shift.",
              "longExp": "Booth's algorithm multiplies signed 2's-complement numbers efficiently by scanning adjacent multiplier bits from right to left using the pair (Q_n, Q_(n-1)) (often written Q_0 Q_(-1)): if 00 or 11, perform only an Arithmetic Shift Right (ASR); if 10 (start of a run of 1s), compute A = A - M then ASR; if 01 (end of a run of 1s), compute A = A + M then ASR. Reversing the sequence to Q_(n-1) Q_n would invert the add/subtract operations!"
            },
            {
              "id": "ga-coa-m1-2",
              "year": "PYQ 2022 & 2026",
              "q": "A Stack-organized computer uses which type of instruction format?",
              "options": [
                "Indirect addressing",
                "Two-address instructions",
                "Zero-address instructions",
                "Index addressing"
              ],
              "ans": 2,
              "shortExp": "Stack-organized CPUs implicitly pop operands from and push results to the Top of Stack, needing zero explicit operand addresses.",
              "longExp": "In a stack-organized architecture, arithmetic/logic instructions like ADD, SUB, and MUL do not specify register or memory addresses in the instruction word—they implicitly pop the top two values from the hardware pushdown stack, compute the result, and push it back on top. Only PUSH and POP take an address. Hence stack machines use Zero-Address Instructions (evaluating expressions in Reverse Polish / Postfix notation)."
            },
            {
              "id": "ga-coa-m1-3",
              "year": "PYQ 2024 & 2025",
              "q": "In which addressing mode does the main memory location specified in the instruction hold the Effective Address of the operand?",
              "options": [
                "Immediate addressing",
                "Direct addressing",
                "Register addressing",
                "Indirect addressing"
              ],
              "ans": 3,
              "shortExp": "In Indirect Addressing, the address field points to a memory location containing a pointer (the Effective Address) to the actual operand.",
              "longExp": "Compare the core addressing modes: (1) Immediate: operand value is directly inside the instruction. (2) Direct (Absolute): instruction holds the Effective Address (EA = A), so 1 memory read fetches the operand. (3) Register: operand is in a CPU register. (4) Indirect: instruction holds address A, memory[A] stores the Effective Address (EA = M[A]), and memory[EA] holds the actual operand—requiring 2 memory references, just like C pointers."
            }
          ]
        },
        {
          "id": "coa-m2",
          "shortName": "Module II",
          "name": "Module II: Memory Organization, Cache, Virtual Memory & I/O",
          "prereqs": [
            "coa-p-2"
          ],
          "topics": [
            {
              "id": "coa-2-1",
              "title": "Memory Hierarchy & Temporal vs Spatial Locality",
              "priority": "HIGH",
              "note": "Asked in 2023 & 2025 + MCQs",
              "videos": [
                {
                  "title": "Cache Memory & Locality of Reference — Neso Academy",
                  "url": "https://www.youtube.com/watch?v=Ez_kyBS-y5w"
                }
              ]
            },
            {
              "id": "coa-2-2",
              "title": "Cache Mapping (Direct, Associative, Set-Associative) Bit-Split Numericals",
              "priority": "MUST",
              "note": "Asked EVERY SINGLE YEAR (2022–2026)!",
              "videos": [
                {
                  "title": "Cache Mapping Techniques Overview — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=m1dA7D6c3C0"
                },
                {
                  "title": "Direct Mapping Bit-Split Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=eObN3u3eAnU"
                },
                {
                  "title": "Set-Associative Mapping Bit-Split — Neso Academy",
                  "url": "https://www.youtube.com/watch?v=KhAh6thw_TI"
                }
              ]
            },
            {
              "id": "coa-2-3",
              "title": "Average Memory Access Time (AMAT) & Multi-level Cache",
              "priority": "MUST",
              "note": "Asked in 2022–2026",
              "videos": [
                {
                  "title": "Associative Cache Mapping — Neso Academy",
                  "url": "https://www.youtube.com/watch?v=uwnsMaH-iV0"
                },
                {
                  "title": "Cache Memory & Locality of Reference — Neso Academy",
                  "url": "https://www.youtube.com/watch?v=Ez_kyBS-y5w"
                }
              ]
            },
            {
              "id": "coa-2-4",
              "title": "Virtual Memory, Paging Address Translation, TLB & Page Replacement",
              "priority": "MUST",
              "note": "Asked in 2022–2026",
              "videos": [
                {
                  "title": "Logical to Physical Address Translation (Paging) — CS Engg Gyan",
                  "url": "https://www.youtube.com/watch?v=Vowi9I0Y4AM"
                },
                {
                  "title": "LRU Page Replacement Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=dYIoWkCvd6A"
                }
              ]
            },
            {
              "id": "coa-2-5",
              "title": "Modes of Transfer, Handshaking & DMA",
              "priority": "LOW",
              "note": "Minimal descriptive appearances",
              "videos": [
                {
                  "title": "Cache Memory & Locality of Reference — Neso Academy",
                  "url": "https://www.youtube.com/watch?v=Ez_kyBS-y5w"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "coa-q4",
              "topicId": "coa-2-2",
              "year": "PYQ 2022 & 2025",
              "marks": 6,
              "question": "Main Memory = 256 MB, Cache = 1 MB, Block size = 128 B, 8 blocks/set. Find address subfield bits for Direct, Associative, and Set-Associative mapping.",
              "solution": "Physical Address (PA) = log2(256 MB) = log2(2^28) = 28 bits.\nBlock Offset = log2(128 B) = 7 bits.\nTotal Cache Blocks = 1 MB / 128 B = 2^20 / 2^7 = 2^13 blocks.\n\n1. Direct Mapping:\n   Offset = 7 bits | Line/Index = 13 bits | Tag = 28 - 13 - 7 = 8 bits.\n2. Fully Associative Mapping:\n   Offset = 7 bits | Tag = 28 - 7 = 21 bits.\n3. 8-Way Set-Associative Mapping:\n   #Sets = 2^13 / 8 = 2^10 => Set Index = 10 bits | Offset = 7 bits | Tag = 28 - 10 - 7 = 11 bits.",
              "videos": [
                {
                  "title": "Direct Mapping Bit-Split Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=eObN3u3eAnU"
                },
                {
                  "title": "Set-Associative Mapping Bit-Split — Neso Academy",
                  "url": "https://www.youtube.com/watch?v=KhAh6thw_TI"
                }
              ]
            },
            {
              "id": "coa-q5",
              "topicId": "coa-2-3",
              "year": "PYQ 2024 & 2026",
              "marks": 4,
              "question": "Cache access time = 100 ns, Main Memory access time = 1200 ns. If Effective Access Time is 20% greater than cache access time, find the Hit Ratio (h).",
              "solution": "Given: Tc = 100 ns, Tm = 1200 ns.\nEAT = 100 + 20% of 100 = 120 ns.\nUsing simultaneous access formula: EAT = h·Tc + (1 - h)·Tm\n  120 = 100h + 1200(1 - h) = 1200 - 1100h\n  1100h = 1080  =>  h = 1080 / 1100 ≈ 0.9818 (98.18%).\n(Note: If hierarchical EAT = Tc + (1-h)Tm is used: 120 = 100 + (1-h)1200 => 1-h = 20/1200 => h = 98.33%.)",
              "videos": [
                {
                  "title": "Associative Cache Mapping — Neso Academy",
                  "url": "https://www.youtube.com/watch?v=uwnsMaH-iV0"
                },
                {
                  "title": "Cache Memory & Locality of Reference — Neso Academy",
                  "url": "https://www.youtube.com/watch?v=Ez_kyBS-y5w"
                }
              ]
            },
            {
              "id": "coa-q6",
              "topicId": "coa-2-4",
              "year": "PYQ 2026",
              "marks": 6,
              "question": "Logical Address = 14 bits, Physical Address = 12 bits, Page Size = 512 B. Page Table maps Logical Page 2 -> Physical Frame 5. Find Physical Address for Logical Address 1025.",
              "solution": "1. Page Size = 512 B = 2^9 => Offset bits = 9.\n2. Logical Page Number = floor(1025 / 512) = 2.\n3. Page Offset = 1025 mod 512 = 1.\n4. From Page Table: Logical Page 2 -> Physical Frame 5.\n5. Physical Address = (Frame × Page Size) + Offset = (5 × 512) + 1 = 2560 + 1 = 2561.",
              "videos": [
                {
                  "title": "Logical to Physical Address Translation (Paging) — CS Engg Gyan",
                  "url": "https://www.youtube.com/watch?v=Vowi9I0Y4AM"
                },
                {
                  "title": "Logical vs Physical Address Space & Paging — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=30P73tWmU0s"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-coa-m2-1",
              "year": "PYQ 2024 & 2025",
              "q": "If memory access takes 20 ns with cache and 110 ns without cache, and cache access time is 10 ns, what is the cache hit ratio?",
              "options": [
                "93%",
                "90%",
                "88%",
                "87%"
              ],
              "ans": 1,
              "shortExp": "Solving 20 = 10h + 110(1 - h) gives 100h = 90, so hit ratio h = 0.90 (90%).",
              "longExp": "Using the Average/Effective Memory Access Time (EMAT) formula for simultaneous access: T_avg = h · T_cache + (1 - h) · T_main. Plugging in T_avg = 20 ns, T_cache = 10 ns, and T_main = 110 ns:\n20 = 10h + 110 - 110h\n20 = 110 - 100h\n100h = 90  =>  h = 0.90 = 90%. Always verify: 0.9(10) + 0.1(110) = 9 + 11 = 20 ns!"
            },
            {
              "id": "ga-coa-m2-2",
              "year": "PYQ 2026",
              "q": "Which of the following cache misses CANNOT be avoided by increasing the cache size?",
              "options": [
                "Conflict Misses",
                "Capacity Misses",
                "Compulsory Misses",
                "Read Misses"
              ],
              "ans": 2,
              "shortExp": "Compulsory (cold-start) misses happen the very first time a block is ever referenced, regardless of how big the cache is.",
              "longExp": "The '3 C's' of cache misses are:\n1. Compulsory (Cold) Misses: The very first access to any memory block must miss because the cache starts empty—even an infinite-sized cache suffers compulsory misses (reduced only by larger block size or prefetching).\n2. Capacity Misses: Cache is too small to hold the working set—eliminated by increasing cache size.\n3. Conflict Misses: Multiple blocks map to the same cache line/set—eliminated by higher associativity (fully associative cache eliminates conflict misses)."
            },
            {
              "id": "ga-coa-m2-3",
              "year": "PYQ 2024 & 2025",
              "q": "Which memory has the largest storage capacity (and sits lowest from CPU) in the memory hierarchy?",
              "options": [
                "Auxiliary / Secondary memory",
                "RAM (Main memory)",
                "Associative memory",
                "Cache memory"
              ],
              "ans": 0,
              "shortExp": "Auxiliary (Secondary) memory like HDD/SSD sits at the base of the memory hierarchy with the largest capacity and lowest cost per bit.",
              "longExp": "In the memory hierarchy (from top/fastest to bottom/largest): CPU Registers → L1/L2/L3 Cache → Main Memory (RAM) → Secondary / Auxiliary Memory (SSD, HDD, Magnetic Tape). Moving down the hierarchy increases storage capacity and access time (slower), while decreasing cost per bit."
            }
          ]
        },
        {
          "id": "coa-m3",
          "shortName": "Module III",
          "name": "Module III: Pipeline, Reservation Tables & ILP",
          "prereqs": [
            "coa-p-2"
          ],
          "topics": [
            {
              "id": "coa-3-1",
              "title": "Linear Pipeline Speedup, Efficiency & Throughput Proofs/Numericals",
              "priority": "MUST",
              "note": "Asked in 2022, 2023, 2025, 2026",
              "videos": [
                {
                  "title": "Pipelining Intro & Speedup Structure — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=nv0yAm5gc-E"
                }
              ]
            },
            {
              "id": "coa-3-2",
              "title": "Reservation Table: Forbidden Latency, Collision Vector, State Diagram, Greedy Cycles & MAL",
              "priority": "MUST",
              "note": "12-MARK GUARANTEED QUESTION — appeared in ALL 5 YEARS!",
              "videos": [
                {
                  "title": "Reservation Table: Forbidden Latency, Collision Vector & MAL — Shanu Kuttan",
                  "url": "https://www.youtube.com/watch?v=2PIj3YekQlk"
                },
                {
                  "title": "Reservation Table: Greedy Cycles & Lower/Upper Bounds of MAL — Shanu Kuttan",
                  "url": "https://www.youtube.com/watch?v=7AdfBuh9AdE"
                }
              ]
            },
            {
              "id": "coa-3-3",
              "title": "Super-pipelining, Superscalar, VLIW & ILP Techniques",
              "priority": "HIGH",
              "note": "Asked in 2022 & 2026",
              "videos": [
                {
                  "title": "Pipelining Intro & Speedup Structure — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=nv0yAm5gc-E"
                }
              ]
            },
            {
              "id": "coa-3-4",
              "title": "Array vs Vector Processors & Flynn's Taxonomy",
              "priority": "HIGH",
              "note": "Asked in 2022, 2023, 2024",
              "videos": [
                {
                  "title": "Pipelining Intro & Speedup Structure — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=nv0yAm5gc-E"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "coa-q7",
              "topicId": "coa-3-1",
              "year": "PYQ 2023, 2025 & 2026",
              "marks": 6,
              "question": "A non-pipelined processor takes 100 ns per task. A 6-stage pipelined version has a 20 ns clock cycle. Find (i) Speedup for 1000 tasks, (ii) Theoretical max speedup, (iii) Efficiency for 1000 tasks.",
              "solution": "Given: Tn = 100 ns, k = 6 stages, Tp = 20 ns, n = 1000.\n(i) Speedup S = (n · Tn) / ((k + n - 1) · Tp) = (1000 × 100) / (1005 × 20) = 100,000 / 20,100 ≈ 4.975.\n(ii) Theoretical Max Speedup (as n → ∞) = Tn / Tp = 100 / 20 = 5.0.\n(iii) Efficiency = S / k = 4.975 / 6 ≈ 0.829 (82.9%).",
              "videos": [
                {
                  "title": "Pipelining Intro & Speedup Structure — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=nv0yAm5gc-E"
                }
              ]
            },
            {
              "id": "coa-q8",
              "topicId": "coa-3-2",
              "year": "PYQ 2022 & 2026 (12 Marks!)",
              "marks": 12,
              "question": "Reservation Table (6 cols): S1={1,6}, S2={2,5}, S3={3}, S4={4}, S5={2,6}. Find Forbidden Latencies, Initial Collision Vector (ICV), Simple Cycles, Greedy Cycles, and MAL (with bounds).",
              "solution": "1. Forbidden Latencies (column differences per row):\n   - S1: 6-1 = 5 | S2: 5-2 = 3 | S5: 6-2 = 4.\n   - Forbidden Set F = {3, 4, 5}. Permissible Latencies = {1, 2, 6+}.\n2. Initial Collision Vector (ICV, bits 5..1): C0 = (1 1 1 0 0).\n3. State Transitions (shift right by latency L, OR with C0):\n   - From 11100: L=1 -> (01110 | 11100) = 11110;  L=2 -> (00111 | 11100) = 11111;  L>=6 -> 11100.\n   - From 11110: L=1 -> (01111 | 11100) = 11111;  L>=6 -> 11100.\n   - From 11111: only L>=6 -> 11100.\n4. Simple Cycles & Average Latencies:\n   - (6) -> avg 6 | (1, 6) -> 3.5 | (2, 6) -> 4 | (1, 1, 6) -> 8/3 = 2.67.\n5. Greedy Cycle: (1, 1, 6) (always taking smallest available latency 1 -> 1 -> 6).\n6. MAL = 8/3 = 2.67 cycles.\n   Bounds: Lower Bound = max X's in any row = 2; Upper Bound = (# of 1s in ICV) + 1 = 3 + 1 = 4.",
              "videos": [
                {
                  "title": "Reservation Table: Forbidden Latency, Collision Vector & MAL — Shanu Kuttan",
                  "url": "https://www.youtube.com/watch?v=2PIj3YekQlk"
                },
                {
                  "title": "Reservation Table: Greedy Cycles & Lower/Upper Bounds of MAL — Shanu Kuttan",
                  "url": "https://www.youtube.com/watch?v=7AdfBuh9AdE"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-coa-m3-1",
              "year": "PYQ 2025",
              "q": "A non-pipelined system takes 50 ns per task. A 6-segment pipeline has a 10 ns clock cycle. What is the speedup ratio for 100 tasks?",
              "options": [
                "21/100",
                "100/21",
                "21/4",
                "4/21"
              ],
              "ans": 1,
              "shortExp": "Speedup S = (100 × 50) / ((6 + 100 - 1) × 10) = 5000 / 1050 = 100/21.",
              "longExp": "The speedup of a k-stage linear pipeline executing n tasks is:\nS = (n · T_non-pipe) / ((k + n - 1) · T_pipe).\nHere n = 100, T_non-pipe = 50 ns, k = 6, T_pipe = 10 ns.\n- Non-pipelined total time = 100 × 50 = 5000 ns.\n- Pipelined total time = (6 + 100 - 1) × 10 = 105 × 10 = 1050 ns.\n- Speedup S = 5000 / 1050 = 500 / 105 = 100 / 21 ≈ 4.76 (note: as n → ∞, S approaches 50/10 = 5)."
            },
            {
              "id": "ga-coa-m3-2",
              "year": "PYQ 2024 & 2026",
              "q": "In a 4-segment floating-point arithmetic pipeline, what is the correct order of sub-operations? (1) Normalize result (2) Add/Sub mantissas (3) Align mantissas (4) Compare exponents",
              "options": [
                "3, 4, 2, 1",
                "4, 3, 2, 1",
                "2, 3, 4, 1",
                "4, 2, 3, 1"
              ],
              "ans": 1,
              "shortExp": "Floating-point add/sub always runs: Compare exponents (4) → Align mantissas (3) → Add/Sub mantissas (2) → Normalize (1).",
              "longExp": "To add or subtract two floating-point numbers (e.g., 1.25 × 10^3 + 3.5 × 10^1), their exponents MUST match first:\nStage 1 — Compare exponents (4) to find difference d = E1 - E2.\nStage 2 — Align mantissas (3) by shifting the smaller number's mantissa right by d bits.\nStage 3 — Add or subtract the aligned mantissas (2).\nStage 4 — Normalize the result (1) so the leading digit is non-zero and adjust the exponent."
            },
            {
              "id": "ga-coa-m3-3",
              "year": "PYQ 2024 & 2025",
              "q": "SIMD in Flynn's Taxonomy represents a computer organization that:",
              "options": [
                "Processes several independent programs simultaneously",
                "Contains a single control unit and single processor unit",
                "Includes many processing units supervised by a single common control unit",
                "None of the above"
              ],
              "ans": 2,
              "shortExp": "SIMD (Single Instruction, Multiple Data) broadcasts one instruction from a common Control Unit to multiple processing elements operating on different data.",
              "longExp": "Flynn's Classification categorizes computers by Instruction and Data streams:\n- SISD: Classic single-core von Neumann CPU.\n- SIMD: One common Control Unit sends the SAME instruction simultaneously to many Processing Elements (PEs), each working on its own data element (used in Vector/Array processors & GPUs).\n- MISD: Rare fault-tolerant systems.\n- MIMD: Modern multicore/multiprocessor systems executing independent instructions on independent data."
            }
          ]
        },
        {
          "id": "coa-m4",
          "shortName": "Module IV",
          "name": "Module IV: Pipeline Hazards, Dataflow, RISC/CISC & Control Unit",
          "prereqs": [
            "coa-3-1"
          ],
          "topics": [
            {
              "id": "coa-4-1",
              "title": "Pipeline Hazards (Structural, Data RAW/WAR/WAW, Control) & Forwarding",
              "priority": "MUST",
              "note": "Asked in 2023–2026",
              "videos": [
                {
                  "title": "Pipeline Data Hazards (RAW/WAR/WAW) & Forwarding — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=3bkgwvfQSNQ"
                }
              ]
            },
            {
              "id": "coa-4-2",
              "title": "Dataflow Graph Construction & Control Flow vs Dataflow Architecture",
              "priority": "MUST",
              "note": "Asked in 2022, 2023, 2025, 2026",
              "videos": [
                {
                  "title": "Data Flow Graph (DFG) Explained — Ekeeda",
                  "url": "https://www.youtube.com/watch?v=bsSSzw1eBZo"
                }
              ]
            },
            {
              "id": "coa-4-3",
              "title": "RISC vs CISC & Centralized vs Distributed Shared Memory",
              "priority": "HIGH",
              "note": "Asked in 2022, 2024, 2025",
              "videos": [
                {
                  "title": "Hardwired vs Microprogrammed Control Unit — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=l1vBkZWyELk"
                }
              ]
            },
            {
              "id": "coa-4-4",
              "title": "Hardwired vs Microprogrammed Control Unit (Block Diagram & Comparison)",
              "priority": "MUST",
              "note": "12-mark repeat in 2024 & 2025!",
              "videos": [
                {
                  "title": "Microprogrammed Control Unit Block Diagram — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=5Sk5OpoT66E"
                },
                {
                  "title": "Hardwired Control Unit Design — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=BmhCxKRisQA"
                },
                {
                  "title": "Hardwired vs Microprogrammed Control Unit — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=l1vBkZWyELk"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "coa-q9",
              "topicId": "coa-4-1",
              "year": "PYQ 2026",
              "marks": 6,
              "question": "A 5-stage pipeline (IF, ID, EX, MEM, WB) executes 10 instructions where 3 instructions depend on the immediate previous instruction's ALU result. Calculate total cycles WITHOUT forwarding (stalls) and WITH data forwarding.",
              "solution": "1. Base cycles (no hazards) = k + n - 1 = 5 + 10 - 1 = 14 cycles.\n2. WITHOUT Forwarding: Each ALU-to-ALU RAW dependency stalls ID for 2 cycles waiting for WB (assuming register file read/write in same cycle) -> 3 × 2 = 6 stall cycles => Total = 14 + 6 = 20 cycles. (Note: if WB finishes before ID reads, 3 × 3 = 9 stalls => 23 cycles — state your assumption clearly!)\n3. WITH Data Forwarding: EX output forwards directly to next instruction's EX input -> 0 stall cycles for ALU-to-ALU RAW => Total = 14 cycles.",
              "videos": [
                {
                  "title": "Pipeline Data Hazards (RAW/WAR/WAW) & Forwarding — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=3bkgwvfQSNQ"
                }
              ]
            },
            {
              "id": "coa-q10",
              "topicId": "coa-4-2",
              "year": "PYQ 2022, 2023 & 2025",
              "marks": 6,
              "question": "Draw the Data Flow Graph (DFG) for: A=P+Q; B=A/Q; C=P*A; D=C-B; E=C*A; F=D/E. State differences between Dataflow & Control-flow architecture.",
              "solution": "Data Flow Graph Nodes & Directed Edges:\n  - Inputs: P, Q\n  - Node(+) takes (P, Q) -> outputs A\n  - Node(/) takes (A, Q) -> outputs B  |  Node(*) takes (P, A) -> outputs C  [B & C execute in parallel!]\n  - Node(-) takes (C, B) -> outputs D  |  Node(*) takes (C, A) -> outputs E  [D & E execute in parallel!]\n  - Node(/) takes (D, E) -> outputs F.\n\nControl-Flow vs Dataflow:\n- Control-flow uses a Program Counter (PC) and sequential execution with shared mutable memory.\n- Dataflow has NO PC; an instruction fires immediately as soon as all its input data tokens arrive, exposing maximum parallelism.",
              "videos": [
                {
                  "title": "Data Flow Graph (DFG) Explained — Ekeeda",
                  "url": "https://www.youtube.com/watch?v=bsSSzw1eBZo"
                }
              ]
            },
            {
              "id": "coa-q11",
              "topicId": "coa-4-4",
              "year": "PYQ 2024 & 2025 (12 Marks!)",
              "marks": 12,
              "question": "Explain the organization of a Microprogrammed Control Unit with a block diagram. Compare Hardwired vs Microprogrammed Control Units.",
              "solution": "Microprogrammed CU Block Diagram Components:\n  Next-Address Generator (Sequencer) → Control Address Register (CAR) → Control Memory (ROM storing microinstructions) → Control Data Register (CDR) → Control Signals + Next-Address feedback.\n\nComparison:\n- Speed: Hardwired is faster (combinational logic gates); Microprogrammed is slower (ROM access).\n- Flexibility: Hardwired requires rewiring hardware; Microprogrammed only updates Control Memory firmware.\n- Use Case: Hardwired -> RISC; Microprogrammed -> CISC.",
              "videos": [
                {
                  "title": "Microprogrammed Control Unit Block Diagram — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=5Sk5OpoT66E"
                },
                {
                  "title": "Hardwired vs Microprogrammed Control Unit — Engineering Funda",
                  "url": "https://www.youtube.com/watch?v=l1vBkZWyELk"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-coa-m4-1",
              "year": "PYQ 2026",
              "q": "\"Data Forwarding\" (or Bypassing) in a pipelined processor is specifically used to resolve which hazard?",
              "options": [
                "WAW hazards",
                "WAR hazards",
                "RAW hazards",
                "Branch penalties"
              ],
              "ans": 2,
              "shortExp": "Data Forwarding routes an ALU result directly from EX/MEM to the next instruction's EX stage, eliminating RAW stalls.",
              "longExp": "A Read-After-Write (RAW) hazard (true data dependency) happens when instruction I2 needs a register value computed by I1 before I1 reaches the Write-Back (WB) stage. Without forwarding, I2 must stall for 2+ cycles. Data Forwarding adds internal multiplexers and bypass paths from the EX/MEM and MEM/WB pipeline registers directly back to the ALU inputs, resolving RAW hazards without waiting for WB. (Branch penalties are control hazards; WAR/WAW occur mainly in out-of-order execution and are solved by register renaming.)"
            },
            {
              "id": "ga-coa-m4-2",
              "year": "PYQ 2026",
              "q": "What is the main disadvantage of the Hardwired Control Unit approach?",
              "options": [
                "It is too slow",
                "It is less flexible and difficult to design for complex instruction sets",
                "It requires large Control Memory ROM",
                "It cannot generate control signals"
              ],
              "ans": 1,
              "shortExp": "Hardwired CUs use fixed logic gates—very fast, but hard to modify/debug and impractical for complex CISC instruction sets.",
              "longExp": "A Hardwired Control Unit generates control signals via fixed combinational digital circuits (decoders, gates, flip-flops). While it achieves the highest execution speed (ideal for RISC CPUs), changing or fixing an instruction requires physically redesigning the hardware circuit, and implementing hundreds of complex instructions makes the logic wildly complicated. Microprogrammed CUs store control words in Control Memory (ROM), making them much more flexible for CISC processors."
            },
            {
              "id": "ga-coa-m4-3",
              "year": "PYQ 2025",
              "q": "Which pipeline conflict occurs in the sequence: Load R1; Load R2; Add R1, R2; Store R3?",
              "options": [
                "Resource conflicts",
                "Data dependency",
                "Branch difficulties",
                "No conflict"
              ],
              "ans": 1,
              "shortExp": "'Add R1, R2' depends directly on values being loaded into R1 and R2 by the preceding Load instructions (RAW data dependency).",
              "longExp": "Instruction 3 ('Add R1, R2') must read registers R1 and R2 immediately after Instruction 1 and Instruction 2 load them from memory. In a pipeline, Load R2 hasn't finished fetching from memory when Add tries to decode/execute—creating a classic Load-Use Read-After-Write (RAW) Data Dependency hazard (resolved via hardware interlocks/stalls, delayed load, or operand forwarding)."
            }
          ]
        }
      ],
      "pyqAnalysis": {
        "yearsCovered": "2022, 2023, 2024, 2025, 2026 (5 Papers)",
        "exactRepeats": [
          "Reservation Table (Forbidden Latency, Collision Vector, State Diagram, Simple/Greedy Cycles, MAL) — 5/5 YEARS (exact 9-col table repeated in 2024 & 2025; exact 6-col table repeated in 2022 & 2026!)",
          "Evaluate X=((A+B)*(C+D))/(E*(F-G)) in 0-, 1-, 2-, 3-address formats — verbatim in 2023 & 2025",
          "Cache Bit-Split (256MB MM, 1MB Cache, 128B block, 8-way set) — verbatim in 2022 & 2025",
          "Microprogrammed CU Block Diagram + Hardwired vs Microprogrammed — verbatim in 2024 & 2025",
          "Dataflow Graph (A=P+Q, B=A/Q, C=P*A, D=C-B, E=C*A, F=D/E) — repeated in 2022, 2023 & 2025"
        ],
        "canAvoid": [
          "Handshaking / Asynchronous I/O timing diagrams (0 appearances in 2022–2026)",
          "Wallace Tree Adder (only 1 appearance in 2026; optional compared to CLA/Booth/Division)"
        ]
      },
      "playlists": [
        {
          "title": "COA Complete Playlist — Gate Smashers",
          "url": "https://www.youtube.com/playlist?list=PLxCzCOWd7aiHMonh3G6QNKq53C6oNXGrX",
          "note": "Fastest for exam prep"
        },
        {
          "title": "COA Complete Playlist — Neso Academy",
          "url": "https://www.youtube.com/playlist?list=PLBlnK6fEyqRgLLlzdgiTUKULKJPYc0A4q",
          "note": "Best for Cache & Virtual Memory"
        },
        {
          "title": "COA Complete Playlist — Engineering Funda",
          "url": "https://www.youtube.com/playlist?list=PLgwJf8NK-2e7XZXcFujMw--IDZ2nnsXNT",
          "note": "Best for Arithmetic & Control Unit"
        }
      ],
      "videos": [
        {
          "id": "coa-v1",
          "mod": "Mod I",
          "title": "0/1/2/3-Address Instruction Formats Solved",
          "channel": "Shanu Kuttan",
          "dur": "17 min",
          "url": "https://www.youtube.com/watch?v=u0Y5lbe8_vU"
        },
        {
          "id": "coa-v2",
          "mod": "Mod I",
          "title": "Carry Look-Ahead Adder (CLA) Design",
          "channel": "Engineering Funda",
          "dur": "19 min",
          "url": "https://www.youtube.com/watch?v=B7SRkNyaauQ"
        },
        {
          "id": "coa-v3",
          "mod": "Mod I",
          "title": "Booth's Multiplication Algorithm",
          "channel": "Engineering Funda",
          "dur": "15 min",
          "url": "https://www.youtube.com/watch?v=4zFd3zZlguY"
        },
        {
          "id": "coa-v4",
          "mod": "Mod I",
          "title": "Restoring Division Algorithm",
          "channel": "Engineering Funda",
          "dur": "14 min",
          "url": "https://www.youtube.com/watch?v=Ek-Ea2NnjeQ"
        },
        {
          "id": "coa-v5",
          "mod": "Mod II",
          "title": "Direct, Associative & Set-Associative Mapping",
          "channel": "Gate Smashers",
          "dur": "22 min",
          "url": "https://www.youtube.com/watch?v=eObN3u3eAnU"
        },
        {
          "id": "coa-v6",
          "mod": "Mod II",
          "title": "Set Associative Mapping Bit-Split",
          "channel": "Neso Academy",
          "dur": "11 min",
          "url": "https://www.youtube.com/watch?v=KhAh6thw_TI"
        },
        {
          "id": "coa-v7",
          "mod": "Mod II",
          "title": "Paging Address Translation Numericals",
          "channel": "CS Engg Gyan",
          "dur": "5 min",
          "url": "https://www.youtube.com/watch?v=Vowi9I0Y4AM"
        },
        {
          "id": "coa-v8",
          "mod": "Mod III",
          "title": "Reservation Table: Collision Vector, Greedy Cycle & MAL",
          "channel": "Shanu Kuttan",
          "dur": "27 min",
          "url": "https://www.youtube.com/watch?v=2PIj3YekQlk"
        },
        {
          "id": "coa-v9",
          "mod": "Mod IV",
          "title": "Pipeline Data Hazards & Operand Forwarding",
          "channel": "Engineering Funda",
          "dur": "14 min",
          "url": "https://www.youtube.com/watch?v=3bkgwvfQSNQ"
        },
        {
          "id": "coa-v10",
          "mod": "Mod IV",
          "title": "Data Flow Graph (DFG) Explained",
          "channel": "Ekeeda",
          "dur": "8 min",
          "url": "https://www.youtube.com/watch?v=bsSSzw1eBZo"
        },
        {
          "id": "coa-v11",
          "mod": "Mod IV",
          "title": "Hardwired vs Microprogrammed Control Unit",
          "channel": "Engineering Funda",
          "dur": "13 min",
          "url": "https://www.youtube.com/watch?v=l1vBkZWyELk"
        }
      ],
      "formulas": [
        {
          "title": "Pipeline Speedup & Efficiency (k stages, n tasks)",
          "expr": "Total Cycles = (k + n - 1) · Tp\nSpeedup S = (n · Tn) / ((k + n - 1) · Tp)\nMax Speedup (n → ∞) = Tn / Tp = k | Efficiency = S / k"
        },
        {
          "title": "Cache Bit-Split Formulas",
          "expr": "PA Bits = log2(Main Memory) | Offset = log2(Block Size)\nDirect: Index = log2(#Lines), Tag = PA - Index - Offset\nSet-Assoc (p-way): #Sets = #Lines / p, Set = log2(#Sets), Tag = PA - Set - Offset"
        },
        {
          "title": "Reservation Table MAL Bounds",
          "expr": "Lower Bound = Max X's in any single row\nUpper Bound = (# of 1s in Initial Collision Vector) + 1"
        }
      ]
    },
    {
      "id": "cbs2203",
      "code": "CBS2203",
      "short": "OS",
      "name": "Operating System Concept",
      "icon": "⚙️",
      "credits": 3,
      "examPattern": "60 Marks | 2.5 hrs | Group A (12×1) + 4 from Groups B–E (12 marks each)",
      "compiledPdf": "CBS2203_OS_Syllabus_and_PYQs_2022_to_2026.pdf",
      "prereqTopics": [
        {
          "id": "os-p-1",
          "title": "Prerequisite: OS Fundamentals, Kernel vs User Mode & System Calls",
          "note": "Start here before diving into Processes, Scheduling & Deadlocks",
          "videos": [
            {
              "title": "Complete Operating System One Shot — KnowledgeGATE",
              "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
            }
          ]
        }
      ],
      "modules": [
        {
          "id": "os-m1",
          "shortName": "Module I",
          "name": "Module I: OS Types, System Structure, Processes & Threads",
          "prereqs": [
            "os-p-1"
          ],
          "topics": [
            {
              "id": "os-1-1",
              "title": "OS Types (Batch, Multiprogramming, Timesharing, Multiprocessing, Real-Time)",
              "priority": "MUST",
              "note": "Asked in 2022, 2023, 2024, 2026",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            },
            {
              "id": "os-1-2",
              "title": "Process Concept, PCB, Process State Diagram, Context Switch & Schedulers",
              "priority": "MUST",
              "note": "Asked EVERY year (2022–2026)",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            },
            {
              "id": "os-1-3",
              "title": "Threads vs Processes, User vs Kernel Threads & Multithreading Models",
              "priority": "MUST",
              "note": "Asked in ALL 5 years (2022–2026)",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            },
            {
              "id": "os-1-4",
              "title": "Bootstrapping, Interrupts/Traps, Microkernel & Zombie/Orphan Processes",
              "priority": "MED",
              "note": "Asked in 2022 & 2023 + MCQs",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "os-q1",
              "topicId": "os-1-2",
              "year": "PYQ 2024 & 2025",
              "marks": 4,
              "question": "When the CPU switches from one process to another, explain in detail what happens with a diagram. Name the technique.",
              "solution": "Technique: Context Switching.\nSteps:\n1. Process P0 is running; an interrupt or system call occurs.\n2. OS saves P0's current CPU state (PC, registers, stack pointer, state) into PCB0.\n3. Short-term scheduler selects next process P1 from the Ready Queue.\n4. Dispatcher loads P1's saved state from PCB1 back into CPU registers and sets PC to P1's next instruction.\n5. CPU resumes executing P1. (Context-switch time is pure overhead — no useful user work occurs during the switch.)",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            },
            {
              "id": "os-q2",
              "topicId": "os-1-3",
              "year": "PYQ 2023, 2025 & 2026",
              "marks": 6,
              "question": "Compare Process vs Thread. What resources are created for a thread vs a process, and what are the 3 Multithreading Models?",
              "solution": "Process vs Thread:\n- Process: Heavyweight; gets its own address space (Code, Data, Heap, Stack), open files, and PCB. High context-switch cost.\n- Thread: Lightweight unit inside a process; SHARES Code, Data, Heap, and open files with sibling threads; gets ONLY its own Thread ID, Program Counter, Register Set, and Stack.\n\n3 Multithreading Models (User-to-Kernel mapping):\n1. Many-to-One (fast, but one blocking syscall blocks all threads)\n2. One-to-One (true concurrency on multicore; used by Linux/Windows)\n3. Many-to-Many (multiplexes M user threads onto N <= M kernel threads).",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-os-m1-1",
              "year": "PYQ 2024 & 2026",
              "q": "A Process Control Block (PCB) does NOT contain which of the following?",
              "options": [
                "Process State",
                "Program Counter & Registers",
                "Bootstrap Program",
                "CPU Scheduling Info"
              ],
              "ans": 2,
              "shortExp": "The Bootstrap Program lives in non-volatile ROM/firmware to boot the computer—not inside a process's PCB.",
              "longExp": "Each process has its own PCB maintained by the OS kernel containing Process ID (PID), Process State (Ready/Running/Waiting), Program Counter (next instruction address), CPU Registers, Memory-management info (page tables), Accounting info, and I/O status. The Bootstrap Program (BIOS/UEFI bootloader) is firmware stored in ROM/EPROM that loads the OS kernel when power turns on; it is never stored per-process in a PCB."
            },
            {
              "id": "ga-os-m1-2",
              "year": "PYQ 2026",
              "q": "What is the primary purpose of a multi-programmed operating system?",
              "options": [
                "To reduce RAM usage",
                "To provide an interactive GUI",
                "To keep the CPU busy at all times, maximizing CPU utilization",
                "To run in a distributed cluster"
              ],
              "ans": 2,
              "shortExp": "Multiprogramming keeps multiple jobs in memory so that whenever one waits for I/O, the CPU switches to another job.",
              "longExp": "In a simple batch system, whenever a single running program pauses for slow disk/I/O, the expensive CPU sits idle. Multiprogramming loads several jobs into main memory simultaneously; the moment the running process blocks for I/O, the OS switches the CPU to another ready job. Its primary objective is maximizing CPU utilization (while Time-Sharing extends this with fast time-slices to optimize interactive response time)."
            },
            {
              "id": "ga-os-m1-3",
              "year": "PYQ 2022 & 2025",
              "q": "Which of the following is NOT stored inside a process's Stack segment?",
              "options": [
                "Function parameters",
                "Local variables",
                "Return addresses",
                "PID of child process"
              ],
              "ans": 3,
              "shortExp": "The stack stores call frames (parameters, local variables, return addresses); process metadata like PIDs live in the OS PCB.",
              "longExp": "A process's memory layout has 4 segments: Text (compiled code), Data (global/static variables), Heap (dynamic malloc/new memory), and Stack (temporary activation records pushed on function calls containing function parameters, local variables, and return addresses). Kernel-level process identifiers and parent/child links are maintained securely in the Process Control Block (PCB) in kernel space."
            }
          ]
        },
        {
          "id": "os-m2",
          "shortName": "Module II",
          "name": "Module II: CPU Scheduling, Synchronization & Deadlocks",
          "prereqs": [
            "os-1-2"
          ],
          "topics": [
            {
              "id": "os-2-1",
              "title": "CPU Scheduling Numericals (SJF Preemptive/SRTF, Non-Preemptive, Priority, RR)",
              "priority": "MUST",
              "note": "Asked EVERY SINGLE YEAR (2022–2026)!",
              "videos": [
                {
                  "title": "SJF Preemptive (SRTF) Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=hoN7_VMzw_g"
                },
                {
                  "title": "Shortest Job First (Non-Preemptive) Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=VCIVXPoiLpU"
                }
              ]
            },
            {
              "id": "os-2-2",
              "title": "Critical Section, Peterson's, Lamport's Bakery, Test_and_Set & Swap()",
              "priority": "HIGH",
              "note": "Asked in 2023–2026",
              "videos": [
                {
                  "title": "Process Synchronization & Race Condition — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=3Eaw1SSIqRg"
                }
              ]
            },
            {
              "id": "os-2-3",
              "title": "Semaphores & Classical Problems (Dining Philosophers, Sleeping Barber, Readers-Writers)",
              "priority": "MUST",
              "note": "Asked EVERY SINGLE YEAR (2022–2026)!",
              "videos": [
                {
                  "title": "Sleeping Barber Problem with Semaphore — Lecturetales",
                  "url": "https://www.youtube.com/watch?v=vds61OVcimg"
                },
                {
                  "title": "Dining Philosophers Problem (Semaphore) — Easy Learning",
                  "url": "https://www.youtube.com/watch?v=0ZRlIR-o9mI"
                }
              ]
            },
            {
              "id": "os-2-4",
              "title": "Deadlocks & Banker's Algorithm (Need Matrix, Safe Sequence, Request Check)",
              "priority": "MUST",
              "note": "Asked EVERY SINGLE YEAR (2022–2026)!",
              "videos": [
                {
                  "title": "Banker's Algorithm Step-by-Step Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=7gMLNiEz3nw"
                },
                {
                  "title": "Deadlock Concept & Necessary Conditions — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=rWFH6PLOIEI"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "os-q3",
              "topicId": "os-2-1",
              "year": "PYQ 2024 & 2026",
              "marks": 6,
              "question": "Processes: P1(AT=0, BT=6), P2(AT=1, BT=1), P3(AT=2, BT=4), P4(AT=3, BT=3). Compare Average Waiting Time for Non-Preemptive SJF vs Preemptive SJF (SRTF).",
              "solution": "1. Non-Preemptive SJF:\n   Gantt: | P1 (0–6) | P2 (6–7) | P4 (7–10) | P3 (10–14) |\n   WT = CT - AT - BT:\n   P1 = 0, P2 = 6-1 = 5, P4 = 7-3 = 4, P3 = 10-2 = 8.\n   Avg WT = (0 + 5 + 4 + 8) / 4 = 17 / 4 = 4.25 ms.\n\n2. Preemptive SJF (SRTF):\n   Gantt: | P1(0–1) | P2(1–2) | P3(2–6) | P4(6–9) | P1(9–14) |\n   (At t=1: P1 rem=5, P2=1 -> P2 runs. At t=2: P1 rem=5, P3=4 -> P3 runs; at t=3: P3 rem=3, P4=3 -> tie goes to P3.)\n   CT: P1=14, P2=2, P3=6, P4=9.\n   WT: P1=14-0-6=8, P2=2-1-1=0, P3=6-2-4=0, P4=9-3-3=3.\n   Avg WT = (8 + 0 + 0 + 3) / 4 = 11 / 4 = 2.75 ms.\n   Conclusion: Preemptive SJF (SRTF) achieves a lower average waiting time (2.75 vs 4.25).",
              "videos": [
                {
                  "title": "SJF Preemptive (SRTF) Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=hoN7_VMzw_g"
                },
                {
                  "title": "Shortest Job First (Non-Preemptive) Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=VCIVXPoiLpU"
                }
              ]
            },
            {
              "id": "os-q4",
              "topicId": "os-2-3",
              "year": "PYQ 2024 & 2026",
              "marks": 6,
              "question": "Write the semaphore-based solution to the Sleeping Barber Problem.",
              "solution": "Shared Semaphores & Variables:\n  semaphore customers = 0, barbers = 0, mutex = 1;\n  int waiting = 0; // max chairs = N\n\nBarber():\n  while (true) {\n    wait(customers); // sleep if no customer\n    wait(mutex); waiting--; signal(barbers); signal(mutex);\n    cut_hair();\n  }\n\nCustomer():\n  wait(mutex);\n  if (waiting < N) {\n    waiting++; signal(customers); signal(mutex);\n    wait(barbers); get_haircut();\n  } else {\n    signal(mutex); // leave shop\n  }",
              "videos": [
                {
                  "title": "Sleeping Barber Problem with Semaphore — Lecturetales",
                  "url": "https://www.youtube.com/watch?v=vds61OVcimg"
                },
                {
                  "title": "Dining Philosophers Problem (Semaphore) — Easy Learning",
                  "url": "https://www.youtube.com/watch?v=0ZRlIR-o9mI"
                }
              ]
            },
            {
              "id": "os-q5",
              "topicId": "os-2-4",
              "year": "PYQ 2023 & 2025",
              "marks": 6,
              "question": "Banker's Algorithm: Allocation P0(0,1,1,0), P1(1,2,3,1), P2(1,3,6,5), P3(0,6,3,2), P4(0,0,1,4); Max P0(0,2,1,0), P1(1,6,5,2), P2(2,3,6,6), P3(0,6,5,2), P4(0,6,5,6); Available=(1,5,2,0). Find Need Matrix & Safe Sequence.",
              "solution": "Need = Max - Allocation:\n  P0: (0,1,0,0) | P1: (0,4,2,1) | P2: (1,0,0,1) | P3: (0,0,2,0) | P4: (0,6,4,2).\n\nSafety Check (Work = Available = 1,5,2,0):\n1. P0 Need(0,1,0,0) <= Work(1,5,2,0) -> Run P0 -> Work = (1,6,3,0)\n2. P3 Need(0,0,2,0) <= Work(1,6,3,0) -> Run P3 -> Work = (1,12,6,2)\n3. P1 Need(0,4,2,1) <= Work(1,12,6,2) -> Run P1 -> Work = (2,14,9,3)\n4. P2 Need(1,0,0,1) <= Work(2,14,9,3) -> Run P2 -> Work = (3,17,15,8)\n5. P4 Need(0,6,4,2) <= Work(3,17,15,8) -> Run P4 -> Work = (3,17,16,12)\nSystem is SAFE! One valid Safe Sequence: <P0, P3, P1, P2, P4>.",
              "videos": [
                {
                  "title": "Banker's Algorithm Step-by-Step Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=7gMLNiEz3nw"
                },
                {
                  "title": "Deadlock Concept & Necessary Conditions — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=rWFH6PLOIEI"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-os-m2-1",
              "year": "PYQ 2024, 2025 & 2026",
              "q": "Which one of the following is a Deadlock Avoidance algorithm?",
              "options": [
                "Banker's Algorithm",
                "Round-Robin Algorithm",
                "Elevator (SCAN) Algorithm",
                "FCFS Algorithm"
              ],
              "ans": 0,
              "shortExp": "Banker's Algorithm dynamically checks whether granting a resource request leaves the system in a Safe State.",
              "longExp": "Deadlock handling uses 4 approaches: Prevention (break 1 of 4 conditions), Avoidance (dynamically check safety before allocating), Detection & Recovery, or Ignorance. Dijkstra's Banker's Algorithm is the classic Deadlock Avoidance algorithm: knowing each process's maximum resource claim, it simulates granting a request and verifies that at least one Safe Sequence exists before actually allocating. (Round-Robin and FCFS are CPU schedulers; Elevator/SCAN is disk scheduling.)"
            },
            {
              "id": "ga-os-m2-2",
              "year": "PYQ 2024 & 2026",
              "q": "When several processes access and modify the same shared data concurrently and the final outcome depends on execution order, it is called:",
              "options": [
                "Dynamic condition",
                "Race condition",
                "Essential condition",
                "Critical condition"
              ],
              "ans": 1,
              "shortExp": "A Race Condition occurs when concurrent unsynchronized access to shared data makes the output depend on timing.",
              "longExp": "Suppose two threads both execute `count++` (which compiles to Load → Increment → Store). If interleaved without synchronization, both may read the same initial value and overwrite each other's update—losing an increment! This timing-dependent bug is a Race Condition. Preventing race conditions requires enforcing Mutual Exclusion inside Critical Sections using locks, semaphores, or atomic hardware instructions (test_and_set / swap)."
            },
            {
              "id": "ga-os-m2-3",
              "year": "PYQ 2022 & 2024",
              "q": "The Circular Wait condition for deadlock can be prevented by:",
              "options": [
                "Defining a strict linear ordering of all resource types",
                "Using multithreading",
                "Using UNIX pipes",
                "Using Round-Robin scheduling"
              ],
              "ans": 0,
              "shortExp": "Assigning unique numbers to resource types and requiring requests in strictly increasing order makes a cycle impossible.",
              "longExp": "Deadlock requires all 4 Coffman conditions simultaneously: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait. To break Circular Wait, assign every resource type R_i a unique integer F(R_i) and enforce the protocol that a process holding R_i may only request R_j if F(R_j) > F(R_i). Since numbers strictly increase along any wait chain, no closed cycle P0 → P1 → ... → P0 can ever form!"
            }
          ]
        },
        {
          "id": "os-m3",
          "shortName": "Module III",
          "name": "Module III: Memory Management, Virtual Memory & Disk Scheduling",
          "prereqs": [
            "os-1-2"
          ],
          "topics": [
            {
              "id": "os-3-1",
              "title": "Contiguous Allocation (First-Fit, Best-Fit, Worst-Fit) & Fragmentation",
              "priority": "MUST",
              "note": "Exact problem repeated verbatim in 2024 & 2025!",
              "videos": [
                {
                  "title": "First Fit, Best Fit & Worst Fit Allocation — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=N3rG_1CEQkQ"
                },
                {
                  "title": "First Fit / Best Fit / Worst Fit Solved Question — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=W7wDlABjCQI"
                }
              ]
            },
            {
              "id": "os-3-2",
              "title": "Logical vs Physical Address Space, Paging & Page Table Structure",
              "priority": "HIGH",
              "note": "Asked in 2023 & 2026 + MCQs",
              "videos": [
                {
                  "title": "Logical vs Physical Address Space & Paging — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=30P73tWmU0s"
                },
                {
                  "title": "Logical to Physical Address Translation (Paging) — CS Engg Gyan",
                  "url": "https://www.youtube.com/watch?v=Vowi9I0Y4AM"
                }
              ]
            },
            {
              "id": "os-3-3",
              "title": "Page Replacement Algorithms (FCFS/FIFO, LRU, Optimal, MFU)",
              "priority": "MUST",
              "note": "Asked EVERY SINGLE YEAR (2022–2026)!",
              "videos": [
                {
                  "title": "LRU Page Replacement Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=dYIoWkCvd6A"
                },
                {
                  "title": "FIFO Page Replacement Algorithm — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=8rcUs5RutX0"
                },
                {
                  "title": "Optimal Page Replacement Algorithm — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=q2BpMvPhhrY"
                }
              ]
            },
            {
              "id": "os-3-4",
              "title": "Thrashing (Definition, Causes & Solutions) & Demand Paging",
              "priority": "MUST",
              "note": "Asked in 2022, 2024, 2025 + MCQs",
              "videos": [
                {
                  "title": "Page Replacement, File System & Disk Crash Course — GATE Wallah",
                  "url": "https://www.youtube.com/watch?v=Ak1a0MnvTH0"
                }
              ]
            },
            {
              "id": "os-3-5",
              "title": "Disk Scheduling Numericals (SSTF, SCAN, C-SCAN)",
              "priority": "MUST",
              "note": "Asked EVERY SINGLE YEAR (2022–2026)!",
              "videos": [
                {
                  "title": "SSTF, SCAN & C-SCAN All-in-One Solved Example — LMT",
                  "url": "https://www.youtube.com/watch?v=dEt7mr9R_Z8"
                },
                {
                  "title": "SSTF Disk Scheduling Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=P_dA8VGJjA8"
                },
                {
                  "title": "SCAN Disk Scheduling Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=xouo556RGiE"
                },
                {
                  "title": "C-SCAN Disk Scheduling Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=vLqZ6ZMBkX8"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "os-q6",
              "topicId": "os-3-1",
              "year": "PYQ 2024 & 2025",
              "marks": 6,
              "question": "Six memory partitions: 300, 600, 350, 200, 750, 125 KB. Place processes 115, 500, 358, 200, 375 KB using First-Fit, Best-Fit, and Worst-Fit. Rank them.",
              "solution": "1. First-Fit:\n   115→300 | 500→600 | 358→750 | 200→350 | 375→CANNOT FIT! (1 unallocated)\n2. Best-Fit:\n   115→125 | 500→600 | 358→750 | 200→200 | 375→CANNOT FIT (350 < 375)! Wait: if Best-Fit puts 358→600? No, 500 already took 600. Wait: 358→750 leaves 392 KB (fixed partition can't reuse). If variable partitions, 375 fits in remaining 392 KB! In fixed partitions, Best-Fit allocates 4/5 (same count as First-Fit, less internal fragmentation).\n3. Worst-Fit:\n   115→750 | 500→600 | 358→CANNOT FIT! (only 350,300,200,125 left) | 200→350 | 375→CANNOT FIT! (2 unallocated).\nRanking (Most to Least Efficient): 1. Best-Fit, 2. First-Fit, 3. Worst-Fit.",
              "videos": [
                {
                  "title": "First Fit, Best Fit & Worst Fit Allocation — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=N3rG_1CEQkQ"
                },
                {
                  "title": "First Fit / Best Fit / Worst Fit Solved Question — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=W7wDlABjCQI"
                }
              ]
            },
            {
              "id": "os-q7",
              "topicId": "os-3-3",
              "year": "PYQ 2026",
              "marks": 6,
              "question": "Find the number of page faults using LRU with 3 frames for: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1.",
              "solution": "Trace (3 frames, replace least-recently-used on miss):\n7(F)[7] → 0(F)[7,0] → 1(F)[7,0,1] → 2(F)[2,0,1] → 0(H) → 3(F)[2,0,3] → 0(H) → 4(F)[4,0,3] → 2(F)[4,0,2] → 3(F)[4,3,2] → 0(F)[0,3,2] → 3(H) → 2(H) → 1(F)[1,3,2] → 2(H) → 0(F)[1,0,2] → 1(H) → 7(F)[1,0,7] → 0(H) → 1(H).\nTotal Page Faults = 12 (Hits = 8 out of 20 references; Fault Ratio = 12/20 = 60%).",
              "videos": [
                {
                  "title": "LRU Page Replacement Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=dYIoWkCvd6A"
                },
                {
                  "title": "FIFO Page Replacement Algorithm — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=8rcUs5RutX0"
                }
              ]
            },
            {
              "id": "os-q8",
              "topicId": "os-3-5",
              "year": "PYQ 2024 & 2025",
              "marks": 6,
              "question": "Disk has 400 cylinders (0–399). Head at 120, previous at 140 (moving toward 0). Pending queue: 86, 147, 312, 91, 177, 48, 309, 222, 175, 130. Find total head movement for SSTF, SCAN, and C-SCAN.",
              "solution": "Sorted queue: 48, 86, 91, [120], 130, 147, 175, 177, 222, 309, 312.\n1. SSTF (always nearest):\n   120→130(10)→147(17)→175(28)→177(2)→222(45)→309(87)→312(3)→91(221)→86(5)→48(38)\n   Wait: Check tie/nearest from 120: |130-120|=10 vs |91-120|=29 -> 130 is closer!\n   Total SSTF = (312 - 120) + (312 - 48) = 192 + 264 = 456 cylinders.\n2. SCAN (moving toward 0 first, hits boundary 0, then reverses to 312):\n   120→91→86→48→0→130→147→...→312.\n   Total SCAN = (120 - 0) + (312 - 0) = 120 + 312 = 432 cylinders.\n3. C-SCAN (moving toward 0 -> wraps from 0 to 399 -> serves 312 down to 130):\n   Total C-SCAN = (120 - 0) + (399 - 0) + (399 - 130) = 120 + 399 + 269 = 788 cylinders (or 389 without counting return jump).",
              "videos": [
                {
                  "title": "SSTF, SCAN & C-SCAN All-in-One Solved Example — LMT",
                  "url": "https://www.youtube.com/watch?v=dEt7mr9R_Z8"
                },
                {
                  "title": "SSTF Disk Scheduling Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=P_dA8VGJjA8"
                },
                {
                  "title": "SCAN Disk Scheduling Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=xouo556RGiE"
                },
                {
                  "title": "C-SCAN Disk Scheduling Solved Example — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=vLqZ6ZMBkX8"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-os-m3-1",
              "year": "PYQ 2024 & 2025",
              "q": "A process is said to be 'thrashing' if:",
              "options": [
                "It is spending more time paging (swapping) than executing",
                "It is spending less time paging than executing",
                "A single page fault occurs",
                "Swapping cannot take place"
              ],
              "ans": 0,
              "shortExp": "Thrashing occurs when a process lacks enough frames for its working set and spends most of its time handling page faults.",
              "longExp": "When the degree of multiprogramming becomes too high, each process receives fewer frames than its active Working Set. Processes immediately page-fault, block for disk I/O, and the OS sees low CPU utilization and loads EVEN MORE processes—causing a catastrophic collapse where the system spends nearly all its time swapping pages in and out instead of executing instructions. Eliminated via the Working-Set Model or Page-Fault Frequency (PFF) control."
            },
            {
              "id": "ga-os-m3-2",
              "year": "PYQ 2026",
              "q": "If the logical address space is 2^m and page size is 2^n addressing units, the high-order ___ bits give the page number and the low-order ___ bits give the page offset:",
              "options": [
                "m, n",
                "n, m",
                "m - n, m",
                "m - n, n"
              ],
              "ans": 3,
              "shortExp": "Page offset requires n bits (for 2^n bytes per page), leaving the upper (m - n) bits to index the page number.",
              "longExp": "A logical address in a 2^m byte address space is m bits wide. Since each page contains 2^n bytes, identifying a specific byte inside a page requires exactly n bits (the low-order bits = page offset d). The total number of pages is 2^m / 2^n = 2^(m-n), so the remaining high-order (m - n) bits uniquely identify the page number p used to index into the Page Table."
            },
            {
              "id": "ga-os-m3-3",
              "year": "PYQ 2024",
              "q": "What is Compaction in OS memory management?",
              "options": [
                "A technique for overcoming internal fragmentation",
                "A demand paging algorithm",
                "A technique for overcoming external fragmentation",
                "A disk formatting method"
              ],
              "ans": 2,
              "shortExp": "Compaction shuffles allocated memory blocks together so scattered free holes merge into one large contiguous block (fixing external fragmentation).",
              "longExp": "In variable-sized contiguous allocation, loading and unloading processes leaves many small non-contiguous free holes—total free memory may suffice for a new process, yet no single hole is large enough (External Fragmentation). Compaction relocates running processes in RAM to pack them to one end, coalescing all free space into a single large contiguous block (requires dynamic relocation hardware). Note: Paging also eliminates external fragmentation without compaction."
            }
          ]
        },
        {
          "id": "os-m4",
          "shortName": "Module IV",
          "name": "Module IV: File Systems, I/O Management & Protection/Security",
          "prereqs": [
            "os-3-5"
          ],
          "topics": [
            {
              "id": "os-4-1",
              "title": "File Allocation Methods (Contiguous, Linked, Indexed) & Directory Structures",
              "priority": "HIGH",
              "note": "Asked in 2022, 2023, 2025",
              "videos": [
                {
                  "title": "File Allocation Methods (Contiguous/Linked/Indexed) — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=J6wVO4pvUCw"
                },
                {
                  "title": "File System in Operating Systems — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=0LtuQhNFFe0"
                }
              ]
            },
            {
              "id": "os-4-2",
              "title": "Free-Space Management (Bit Vector, Linked List, Grouping, Counting), Super Block & Mounting",
              "priority": "MUST",
              "note": "Asked in 2023–2026",
              "videos": [
                {
                  "title": "File Management, Allocation & Free Space One-Shot — Vrushali",
                  "url": "https://www.youtube.com/watch?v=-81fY_sWqWg"
                },
                {
                  "title": "File System in Operating Systems — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=0LtuQhNFFe0"
                }
              ]
            },
            {
              "id": "os-4-3",
              "title": "Protection: Access Matrix, ACL, Capability List (C-List)",
              "priority": "MUST",
              "note": "Asked in 2023–2026",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            },
            {
              "id": "os-4-4",
              "title": "Authentication (Password, Token, Biometrics) & Threats (Virus/Worm/Trojan)",
              "priority": "HIGH",
              "note": "Asked in 2022–2026",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            },
            {
              "id": "os-4-5",
              "title": "I/O Hardware, Polling vs Interrupts, Spooling & RAID",
              "priority": "LOW",
              "note": "Only 2022 asked Interrupt vs Polling",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "os-q9",
              "topicId": "os-4-2",
              "year": "PYQ 2024 & 2026",
              "marks": 12,
              "question": "What is a Super Block and why is it required? Explain the 4 free-space management methods on disk.",
              "solution": "Super Block: Metadata block at the start of a UNIX filesystem storing total blocks, free block count, inode table size, block size, and mount flags. Required by OS during mounting to locate root inode and maintain filesystem integrity.\n\n4 Free-Space Management Methods:\n1. Bit Vector (Bitmap): 1 bit per block (0=allocated, 1=free) — fast contiguous block search.\n2. Linked Free List: Each free block points to the next free block — zero extra table overhead, slow traversal.\n3. Grouping: First free block stores addresses of n free blocks (last points to next group).\n4. Counting: Stores (starting block address, count of contiguous free blocks) — compact when files are allocated contiguously.",
              "videos": [
                {
                  "title": "File Management, Allocation & Free Space One-Shot — Vrushali",
                  "url": "https://www.youtube.com/watch?v=-81fY_sWqWg"
                },
                {
                  "title": "File System in Operating Systems — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=0LtuQhNFFe0"
                }
              ]
            },
            {
              "id": "os-q10",
              "topicId": "os-4-3",
              "year": "PYQ 2024, 2025 & 2026",
              "marks": 6,
              "question": "Explain the Access Matrix model. Differentiate between an Access Control List (ACL) and a Capability List (C-List).",
              "solution": "Access Matrix: 2D matrix where Rows = Domains/Users, Columns = Objects (files, printers), Cell M[i,j] = access rights (read, write, execute).\n\n1. ACL (Column-wise): Attached to each OBJECT; lists which users/domains have what rights to that object. Easy to revoke access to a specific file.\n2. Capability List / C-List (Row-wise): Attached to each DOMAIN/USER; lists objects and rights that user possesses (like a keycard). Fast checking at runtime without searching object lists.",
              "videos": [
                {
                  "title": "Complete Operating System One Shot — KnowledgeGATE",
                  "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-os-m4-1",
              "year": "PYQ 2025",
              "q": "Which of the following constitutes the major portion of total time taken when accessing data on a hard disk?",
              "options": [
                "Settle time",
                "Rotational latency",
                "Seek time",
                "Transfer time"
              ],
              "ans": 2,
              "shortExp": "Seek time—physically moving the mechanical disk arm to the target cylinder—dominates disk access time.",
              "longExp": "Disk access time = Seek Time + Rotational Latency + Data Transfer Time. Because moving the mechanical read/write head assembly radially across cylinders (Seek Time, typically several milliseconds) is much slower than disk platter rotation or electronic data transfer, disk scheduling algorithms like SSTF, SCAN, and C-SCAN specifically aim to minimize total head movement (seek time)."
            },
            {
              "id": "ga-os-m4-2",
              "year": "PYQ 2025",
              "q": "The operating system conceptually stores an ___ to decide which user/domain is granted which access rights to which file/object:",
              "options": [
                "File allocation table",
                "Process control block",
                "Access control matrix",
                "File control block"
              ],
              "ans": 2,
              "shortExp": "The Access Control Matrix maps Domains (rows) × Objects (columns) to permitted access rights (read, write, execute).",
              "longExp": "In OS protection, the Access Matrix is the abstract security model where rows represent protection domains (users/processes) and columns represent system objects (files, printers, memory segments). Entry A[i, j] specifies the rights domain i holds on object j. Because this matrix is huge and sparse in practice, OSes store it either column-wise as Access Control Lists (ACLs) or row-wise as Capability Lists (C-Lists)."
            },
            {
              "id": "ga-os-m4-3",
              "year": "PYQ 2026",
              "q": "On systems with multiple operating systems installed, the decision of which OS to load at startup is handled by the:",
              "options": [
                "Boot loader",
                "Process control block",
                "File control block",
                "Short-term scheduler"
              ],
              "ans": 0,
              "shortExp": "A Boot Loader (like GRUB or Windows Boot Manager) presents the multi-OS menu and loads the chosen OS kernel into RAM.",
              "longExp": "When a computer powers on, firmware (BIOS/UEFI) executes a tiny bootstrap loader that locates and starts the system's Boot Loader (such as GRUB on dual-boot Linux/Windows systems). The boot loader lets the user select which operating system kernel to boot, loads it from disk into main memory, and transfers CPU control to it."
            }
          ]
        }
      ],
      "pyqAnalysis": {
        "yearsCovered": "2022, 2023, 2024, 2025, 2026 (5 Papers)",
        "exactRepeats": [
          "First-Fit / Best-Fit / Worst-Fit on partitions (300,600,350,200,750,125 KB) — verbatim in 2024 & 2025!",
          "Page Reference String 5,8,4,0,2,8,4,9,6,5,6,4,5,8 (4 frames) — verbatim in 2024 & 2025!",
          "Disk Scheduling on 400 cylinders (head=120, prev=140) — verbatim in 2024 & 2025!",
          "SJF Preemptive vs Non-Preemptive on P1(0,6), P2(1,1), P3(2,4), P4(3,3) + Sleeping Barber — verbatim in 2024 & 2026!",
          "Super Block & Free Space Management — verbatim in 2024 & 2026!",
          "Banker's Algorithm Safe Sequence — identical table in 2023 & 2025!"
        ],
        "canAvoid": [
          "RAID Levels (0 descriptive questions in 5 years)",
          "Multilevel Feedback Queue & Multiprocessor Scheduling deep math",
          "Monitor syntax (Semaphores dominate 100% of sync questions)"
        ]
      },
      "playlists": [
        {
          "title": "Operating System Complete — Gate Smashers",
          "url": "https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p",
          "note": "Best for semester numericals"
        },
        {
          "title": "Operating System Complete — Neso Academy",
          "url": "https://www.youtube.com/playlist?list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O",
          "note": "Clean textbook theory"
        }
      ],
      "videos": [
        {
          "id": "os-v1",
          "mod": "All",
          "title": "Complete Operating System One Shot",
          "channel": "KnowledgeGATE",
          "dur": "6h 18m",
          "url": "https://www.youtube.com/watch?v=xw_OuOhjauw"
        },
        {
          "id": "os-v2",
          "mod": "Mod II",
          "title": "SJF Preemptive (SRTF) Solved Example",
          "channel": "Gate Smashers",
          "dur": "14 min",
          "url": "https://www.youtube.com/watch?v=hoN7_VMzw_g"
        },
        {
          "id": "os-v3",
          "mod": "Mod II",
          "title": "Sleeping Barber Problem (Semaphore)",
          "channel": "Lecturetales",
          "dur": "23 min",
          "url": "https://www.youtube.com/watch?v=vds61OVcimg"
        },
        {
          "id": "os-v4",
          "mod": "Mod II",
          "title": "Banker's Algorithm with Example",
          "channel": "Gate Smashers",
          "dur": "24 min",
          "url": "https://www.youtube.com/watch?v=7gMLNiEz3nw"
        },
        {
          "id": "os-v5",
          "mod": "Mod III",
          "title": "First Fit, Best Fit & Worst Fit Allocation",
          "channel": "Gate Smashers",
          "dur": "16 min",
          "url": "https://www.youtube.com/watch?v=N3rG_1CEQkQ"
        },
        {
          "id": "os-v6",
          "mod": "Mod III",
          "title": "LRU Page Replacement Example",
          "channel": "Gate Smashers",
          "dur": "8 min",
          "url": "https://www.youtube.com/watch?v=dYIoWkCvd6A"
        },
        {
          "id": "os-v7",
          "mod": "Mod III",
          "title": "Disk Scheduling (SSTF, SCAN, C-SCAN)",
          "channel": "LMT",
          "dur": "10 min",
          "url": "https://www.youtube.com/watch?v=dEt7mr9R_Z8"
        },
        {
          "id": "os-v8",
          "mod": "Mod IV",
          "title": "File Systems & Free Space Management",
          "channel": "Vrushali",
          "dur": "35 min",
          "url": "https://www.youtube.com/watch?v=-81fY_sWqWg"
        }
      ],
      "formulas": [
        {
          "title": "CPU Scheduling Formulas",
          "expr": "TAT = CT - AT  |  WT = TAT - BT  |  RT = First CPU Time - AT"
        },
        {
          "title": "Banker's Algorithm & No-Deadlock Min Units",
          "expr": "Need[i][j] = Max[i][j] - Allocation[i][j]\nMin units for NO deadlock = Σ(Max_i - 1) + 1"
        },
        {
          "title": "Paging & Effective Access Time",
          "expr": "Logical Space 2^m, Page Size 2^n => Page# = m - n bits, Offset = n bits\nEAT = (1 - p)·ma + p·(Page Fault Service Time)"
        }
      ]
    },
    {
      "id": "cbs2204",
      "code": "CBS2204",
      "short": "OOP (Java)",
      "name": "Object Oriented Programming",
      "icon": "☕",
      "credits": 3,
      "examPattern": "60 Marks | 2.5 hrs | Group A (12×1) + 4 from Groups B–E (12 marks each)",
      "compiledPdf": "CBS2204_OOP_Syllabus_and_PYQs_2025_to_2026.pdf",
      "prereqTopics": [
        {
          "id": "oop-p-1",
          "title": "Prerequisite: Java Syntax, Data Types, Loops, Arrays & Methods",
          "note": "Watch this 2-hour crash course if you're brand new to Java",
          "videos": [
            {
              "title": "Java Tutorial for Beginners (2-Hr One Shot) — Apna College",
              "url": "https://www.youtube.com/watch?v=UmnCZ7-9yDY"
            }
          ]
        }
      ],
      "modules": [
        {
          "id": "oop-m1",
          "shortName": "Module I",
          "name": "Module I: OOP Basics & Introduction to Java",
          "prereqs": [
            "oop-p-1"
          ],
          "topics": [
            {
              "id": "oop-1-1",
              "title": "OOP vs Procedural Programming & OOP Pillars",
              "priority": "MUST",
              "note": "Repeated verbatim in 2025 & 2026 (Q2a)",
              "videos": [
                {
                  "title": "Introduction to Object Oriented Programming — CodeWithHarry",
                  "url": "https://www.youtube.com/watch?v=5OrZpBbGKgc"
                },
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            },
            {
              "id": "oop-1-2",
              "title": "Platform Independence (Bytecode & JVM) & Java Buzzwords",
              "priority": "MUST",
              "note": "Repeated verbatim in 2025 & 2026 (Q2b)",
              "videos": [
                {
                  "title": "Java Tutorial for Beginners (2-Hr One Shot) — Apna College",
                  "url": "https://www.youtube.com/watch?v=UmnCZ7-9yDY"
                }
              ]
            },
            {
              "id": "oop-1-3",
              "title": "Why main() is public & static (and effect of default specifier)",
              "priority": "MUST",
              "note": "Repeated verbatim in 2025 & 2026 (Q2c)!",
              "videos": [
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            },
            {
              "id": "oop-1-4",
              "title": "Association, Aggregation & Composition Relationships",
              "priority": "HIGH",
              "note": "Asked in 2026 Q3b",
              "videos": [
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            },
            {
              "id": "oop-1-5",
              "title": "Constructors vs Methods, Arrays, finalize() & Garbage Collection",
              "priority": "HIGH",
              "note": "Asked in 2025 Q3a/b + MCQs",
              "videos": [
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "oop-q1",
              "topicId": "oop-1-3",
              "year": "PYQ 2025 & 2026 (Verbatim!)",
              "marks": 6,
              "question": "Why should the main() method be declared as public and static in Java? What happens if we use the default access specifier instead of public?",
              "solution": "1. public: The JVM sits outside your user-defined class/package; 'public' makes main() visible to the JVM from anywhere.\n2. static: The JVM calls main() BEFORE any object of the class exists, so it must belong to the class itself without instantiation.\n3. If default access specifier is used (omitting public): Code COMPILES cleanly (valid Java method), but fails at RUNTIME with: 'Error: Main method not found in class ..., please define the main method as: public static void main(String[] args)'.",
              "videos": [
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                },
                {
                  "title": "Introduction to Object Oriented Programming — CodeWithHarry",
                  "url": "https://www.youtube.com/watch?v=5OrZpBbGKgc"
                }
              ]
            },
            {
              "id": "oop-q2",
              "topicId": "oop-1-5",
              "year": "PYQ 2025",
              "marks": 6,
              "question": "Write a Java program that stores 5 numbers in an array through a constructor and prints the largest and smallest values.",
              "solution": "class MinMaxArray {\n  int[] arr;\n  MinMaxArray(int[] nums) { this.arr = nums; }\n  void printMinMax() {\n    int min = arr[0], max = arr[0];\n    for (int x : arr) {\n      if (x < min) min = x;\n      if (x > max) max = x;\n    }\n    System.out.println(\"Smallest: \" + min + \", Largest: \" + max);\n  }\n  public static void main(String[] args) {\n    MinMaxArray obj = new MinMaxArray(new int[]{12, 45, 7, 89, 23});\n    obj.printMinMax();\n  }\n}",
              "videos": [
                {
                  "title": "Java Tutorial for Beginners (2-Hr One Shot) — Apna College",
                  "url": "https://www.youtube.com/watch?v=UmnCZ7-9yDY"
                },
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-oop-m1-1",
              "year": "PYQ 2025",
              "q": "Which Java component is responsible for interpreting and executing Java bytecode?",
              "options": [
                "JVM",
                "JDK",
                "Compiler (javac)",
                "JAR"
              ],
              "ans": 0,
              "shortExp": "The JVM (Java Virtual Machine) loads, verifies, and executes platform-neutral .class bytecode on the host OS.",
              "longExp": "Java's compilation-and-execution pipeline works in two steps: First, the Java compiler (`javac`, part of the JDK) compiles `.java` source code into platform-independent Bytecode (`.class` files). Second, the JVM (Java Virtual Machine, included inside JRE) interprets/JIT-compiles and runs that bytecode on the target OS/CPU. That's why JDK = JRE + Dev Tools, JRE = JVM + Core Libraries, and JVM executes bytecode."
            },
            {
              "id": "ga-oop-m1-2",
              "year": "PYQ 2025 & 2026",
              "q": "What is the special method used to initialize objects that is called automatically when an object is created with 'new'?",
              "options": [
                "main()",
                "Constructor",
                "finalize()",
                "run()"
              ],
              "ans": 1,
              "shortExp": "A Constructor shares the exact class name, has no return type (not even void), and runs automatically on object creation.",
              "longExp": "In Java, a Constructor initializes a newly allocated object's instance variables. Key rules: (1) exact same name as its class, (2) NO return type—not even `void`, (3) invoked automatically whenever `new ClassName(...)` runs. If you write no constructor, Java supplies a default no-arg constructor. (`finalize()` was called before garbage collection, `main()` is program entry, and `run()` is for threads.)"
            }
          ]
        },
        {
          "id": "oop-m2",
          "shortName": "Module II",
          "name": "Module II: Class Properties, Strings & Reusability",
          "prereqs": [
            "oop-1-1",
            "oop-1-5"
          ],
          "topics": [
            {
              "id": "oop-2-1",
              "title": "Method Overloading vs Overriding & Overloading main()/static",
              "priority": "MUST",
              "note": "Heavy in 2026 Group C + MCQs",
              "videos": [
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            },
            {
              "id": "oop-2-2",
              "title": "this, super, static & final Keywords + Nested/Inner Classes",
              "priority": "MUST",
              "note": "Asked in both 2025 & 2026",
              "videos": [
                {
                  "title": "Inner & Static Nested Classes in Java — Telusko",
                  "url": "https://www.youtube.com/watch?v=UVOztdkD7WE"
                },
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            },
            {
              "id": "oop-2-3",
              "title": "Immutable String vs Mutable StringBuffer & String Coding",
              "priority": "MUST",
              "note": "String code asked in 2025 & 2026",
              "videos": [
                {
                  "title": "String, StringBuffer & StringBuilder (Mutable vs Immutable) — Telusko",
                  "url": "https://www.youtube.com/watch?v=WQ4aA4-MESE"
                }
              ]
            },
            {
              "id": "oop-2-4",
              "title": "Inheritance, Dynamic Method Dispatch, Abstract Class vs Interface",
              "priority": "MUST",
              "note": "12-mark Group C question in 2025",
              "videos": [
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            },
            {
              "id": "oop-2-5",
              "title": "Packages (Creation, Import & Member Access)",
              "priority": "MED",
              "note": "Asked in 2026 MCQs",
              "videos": [
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "oop-q3",
              "topicId": "oop-2-3",
              "year": "PYQ 2026",
              "marks": 3,
              "question": "Predict the output & explain:\nString s1 = \"java\"; s1.concat(\" rules\"); System.out.println(\"s1 refers to \" + s1);",
              "solution": "Output: s1 refers to java\n\nExplanation: Java's String class is IMMUTABLE. s1.concat(\" rules\") creates a brand-new String object \"java rules\" in the heap, but since we did NOT reassign it back (s1 = s1.concat(...)), s1 still points to the original \"java\" literal in the String Constant Pool. Use StringBuffer/StringBuilder for mutable strings.",
              "videos": [
                {
                  "title": "String, StringBuffer & StringBuilder (Mutable vs Immutable) — Telusko",
                  "url": "https://www.youtube.com/watch?v=WQ4aA4-MESE"
                }
              ]
            },
            {
              "id": "oop-q4",
              "topicId": "oop-2-4",
              "year": "PYQ 2025",
              "marks": 9,
              "question": "Java does not support multiple inheritance with classes. Explain how to implement it using Interfaces, and differentiate Abstract Class vs Interface.",
              "solution": "Multiple Inheritance via Interfaces:\n  interface A { void showA(); }\n  interface B { void showB(); }\n  class Demo implements A, B {\n    public void showA() { System.out.println(\"A\"); }\n    public void showB() { System.out.println(\"B\"); }\n  }\n(Avoids the Diamond Problem since interfaces have no conflicting instance state.)\n\nAbstract Class vs Interface:\n- Abstract Class: extends (single); has constructors, instance variables, concrete + abstract methods.\n- Interface: implements (multiple); constants (public static final), no constructors, supports abstract/default/static methods.",
              "videos": [
                {
                  "title": "Java OOPs in One Shot (Classes, Inheritance, Interfaces) — Apna College",
                  "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-oop-m2-1",
              "year": "PYQ 2025 & 2026",
              "q": "Which keyword is used in Java to prevent a class from being inherited (subclassed)?",
              "options": [
                "super",
                "constant",
                "static",
                "final"
              ],
              "ans": 3,
              "shortExp": "Declaring a class as 'final' (e.g., java.lang.String) forbids any other class from extending it.",
              "longExp": "The `final` keyword in Java has three distinct meanings depending on where it's placed:\n1. `final` variable -> value cannot be reassigned (a constant).\n2. `final` method -> subclasses cannot override it.\n3. `final` class -> no class can inherit/extend it (e.g., `String`, `Integer`, `Math` are final classes for security and immutability)."
            },
            {
              "id": "ga-oop-m2-2",
              "year": "PYQ 2026",
              "q": "When is Method Overriding resolved in Java?",
              "options": [
                "At run time",
                "At compile time",
                "At coding time",
                "During preprocessing"
              ],
              "ans": 0,
              "shortExp": "Method overriding is resolved at runtime via Dynamic Method Dispatch based on the actual object type, not the reference type.",
              "longExp": "Java supports two forms of polymorphism:\n- Compile-time Polymorphism (Method Overloading): Same method name with different parameter lists; compiler picks which version to call at compile time.\n- Runtime Polymorphism (Method Overriding): Subclass redefines a superclass method with the exact same signature. When called via a superclass reference (`Parent p = new Child(); p.show();`), the JVM decides at RUN TIME based on the actual object (`Child`)—known as Dynamic Method Dispatch."
            },
            {
              "id": "ga-oop-m2-3",
              "year": "PYQ 2025",
              "q": "Which type of class can declare abstract methods (methods without a body)?",
              "options": [
                "static class",
                "final class",
                "abstract class",
                "super class"
              ],
              "ans": 2,
              "shortExp": "Any class containing at least one abstract method must be declared as an 'abstract' class (cannot be instantiated directly).",
              "longExp": "An `abstract` class serves as a partial blueprint for subclasses: it can contain both concrete methods (with bodies) and abstract methods (signatures only, ending in `;`). You cannot call `new AbstractClass()` directly; a concrete subclass must `extend` it and implement all inherited abstract methods."
            }
          ]
        },
        {
          "id": "oop-m3",
          "shortName": "Module III",
          "name": "Module III: Exception Handling & Java I/O",
          "prereqs": [
            "oop-2-4"
          ],
          "topics": [
            {
              "id": "oop-3-1",
              "title": "Exception vs Error, Checked vs Unchecked Exceptions",
              "priority": "MUST",
              "note": "Asked in 2026 Q6a & Q7a",
              "videos": [
                {
                  "title": "Exception Handling Keywords (try/catch/throw/throws/finally) — Easy Engg",
                  "url": "https://www.youtube.com/watch?v=EMzgPa4DiUs"
                }
              ]
            },
            {
              "id": "oop-3-2",
              "title": "try-catch-finally, throw vs throws & User-Defined Exceptions",
              "priority": "MUST",
              "note": "Asked in 2025 & 2026",
              "videos": [
                {
                  "title": "Exception Handling Keywords (try/catch/throw/throws/finally) — Easy Engg",
                  "url": "https://www.youtube.com/watch?v=EMzgPa4DiUs"
                },
                {
                  "title": "throw Keyword in Java — Telusko",
                  "url": "https://www.youtube.com/watch?v=kAOYeVYtukY"
                },
                {
                  "title": "User-Defined / Custom Exceptions in Java — Telusko",
                  "url": "https://www.youtube.com/watch?v=V_jVp6WdW0Y"
                }
              ]
            },
            {
              "id": "oop-3-3",
              "title": "Wrapper Classes (Autoboxing/Unboxing) & String ↔ int Conversion",
              "priority": "MUST",
              "note": "Asked in 2025 & 2026",
              "videos": [
                {
                  "title": "Wrapper Classes, Autoboxing & Unboxing — Telusko",
                  "url": "https://www.youtube.com/watch?v=Fyc86kVIePE"
                },
                {
                  "title": "Type Conversion & Parsing in Java — Telusko",
                  "url": "https://www.youtube.com/watch?v=CPk8pffKV64"
                }
              ]
            },
            {
              "id": "oop-3-4",
              "title": "Command Line Args, BufferedReader, Scanner & FileInputStream vs FileReader",
              "priority": "MUST",
              "note": "Asked in 2025 & 2026",
              "videos": [
                {
                  "title": "Java I/O Stream Classes (Byte vs Character Streams) — Easy Engg",
                  "url": "https://www.youtube.com/watch?v=kD_HqZP8MLY"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "oop-q5",
              "topicId": "oop-3-2",
              "year": "PYQ 2025 & 2026",
              "marks": 6,
              "question": "Differentiate throw vs throws. Write a Java example demonstrating a User-Defined Exception class.",
              "solution": "throw vs throws:\n- throw: Used inside a method body to explicitly throw a single exception instance (e.g., throw new AgeException(\"Invalid\")).\n- throws: Used in a method header to declare checked exceptions the caller must handle.\n\nUser-Defined Exception Code:\nclass InvalidAgeException extends Exception {\n  InvalidAgeException(String msg) { super(msg); }\n}\npublic class Test {\n  static void check(int age) throws InvalidAgeException {\n    if (age < 18) throw new InvalidAgeException(\"Underage!\");\n  }\n  public static void main(String[] args) {\n    try { check(15); }\n    catch (InvalidAgeException e) { System.out.println(e.getMessage()); }\n    finally { System.out.println(\"Done.\"); }\n  }\n}",
              "videos": [
                {
                  "title": "User-Defined / Custom Exceptions in Java — Telusko",
                  "url": "https://www.youtube.com/watch?v=V_jVp6WdW0Y"
                },
                {
                  "title": "Exception Handling Keywords (try/catch/throw/throws/finally) — Easy Engg",
                  "url": "https://www.youtube.com/watch?v=EMzgPa4DiUs"
                }
              ]
            },
            {
              "id": "oop-q6",
              "topicId": "oop-3-3",
              "year": "PYQ 2025 & 2026",
              "marks": 4,
              "question": "Explain Wrapper Classes, Autoboxing, Unboxing, and how to convert int ↔ String in Java.",
              "solution": "1. Wrapper Classes wrap primitive types as objects (int→Integer, double→Double, char→Character) needed for Collections & generics.\n2. Autoboxing: automatic primitive → object (Integer x = 10;).\n3. Unboxing: automatic object → primitive (int y = x;).\n4. Conversions:\n   - String to int: int n = Integer.parseInt(\"123\");\n   - int to String: String s = String.valueOf(123);  // or Integer.toString(123);",
              "videos": [
                {
                  "title": "Wrapper Classes, Autoboxing & Unboxing — Telusko",
                  "url": "https://www.youtube.com/watch?v=Fyc86kVIePE"
                },
                {
                  "title": "Type Conversion & Parsing in Java — Telusko",
                  "url": "https://www.youtube.com/watch?v=CPk8pffKV64"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-oop-m3-1",
              "year": "PYQ 2025 & 2026",
              "q": "What is the mechanism in Java used to handle runtime errors gracefully so normal program flow can continue?",
              "options": [
                "Exception handling",
                "BufferedReader",
                "Multithreading",
                "Garbage collection"
              ],
              "ans": 0,
              "shortExp": "Exception handling (try-catch-finally-throw-throws) catches runtime anomalies like division by zero or missing files.",
              "longExp": "Exception Handling separates normal business logic from error-recovery logic using 5 keywords: `try` (risky code), `catch` (handles matching exception), `finally` (always runs for cleanup like closing files), `throw` (explicitly triggers an exception), and `throws` (declares checked exceptions in a method signature). Without it, an unhandled runtime exception crashes the JVM thread immediately."
            },
            {
              "id": "ga-oop-m3-2",
              "year": "PYQ 2025",
              "q": "In Java, which datatype is accepted by default in command-line arguments?",
              "options": [
                "int",
                "String",
                "char",
                "float"
              ],
              "ans": 1,
              "shortExp": "main(String[] args) receives every command-line argument as a String; numbers must be parsed using Wrapper classes.",
              "longExp": "When you execute `java MyApp 42 hello`, the JVM splits the terminal tokens and passes them into `public static void main(String[] args)` as an array of `String` objects (`args[0] = \"42\"`, `args[1] = \"hello\"`). If you need numeric math on `args[0]`, you must explicitly convert it using a Wrapper class method such as `Integer.parseInt(args[0])` or `Double.parseDouble(args[0])`."
            }
          ]
        },
        {
          "id": "oop-m4",
          "shortName": "Module IV",
          "name": "Module IV: Multithreading, Applet & Swing Programming",
          "prereqs": [
            "oop-3-2"
          ],
          "topics": [
            {
              "id": "oop-4-1",
              "title": "Thread Life Cycle, Main Thread & Creating Threads (Thread vs Runnable)",
              "priority": "MUST",
              "note": "Asked in 2025 & 2026",
              "videos": [
                {
                  "title": "Multithreading in Java (Thread & Runnable) — CodeWithHarry",
                  "url": "https://www.youtube.com/watch?v=YDH7f9dTXAs"
                }
              ]
            },
            {
              "id": "oop-4-2",
              "title": "Thread Priorities, sleep(), Blocked vs Waiting State, Synchronization & Deadlock",
              "priority": "MUST",
              "note": "Asked in 2025 & 2026",
              "videos": [
                {
                  "title": "Multithreading in Java (Thread & Runnable) — CodeWithHarry",
                  "url": "https://www.youtube.com/watch?v=YDH7f9dTXAs"
                }
              ]
            },
            {
              "id": "oop-4-3",
              "title": "Multithreading Coding (e.g. ping/PONG 2-thread program)",
              "priority": "HIGH",
              "note": "6-mark coding question in 2026",
              "videos": [
                {
                  "title": "Multithreading in Java (Thread & Runnable) — CodeWithHarry",
                  "url": "https://www.youtube.com/watch?v=YDH7f9dTXAs"
                }
              ]
            },
            {
              "id": "oop-4-4",
              "title": "Applet Life Cycle (init, start, paint, stop, destroy) & Applet Coding",
              "priority": "HIGH",
              "note": "12-mark question in 2025",
              "videos": [
                {
                  "title": "Java Applet Introduction & Life Cycle — Easy Engg",
                  "url": "https://www.youtube.com/watch?v=bLVoxxIUpi4"
                }
              ]
            },
            {
              "id": "oop-4-5",
              "title": "Java Swing Basics (JFrame, JButton, JLabel, Event Handling)",
              "priority": "LOW",
              "note": "Not asked as long question in 2025–2026",
              "videos": [
                {
                  "title": "Java Swing Example (JFrame, JButton, JTextArea) — Easy Engg",
                  "url": "https://www.youtube.com/watch?v=MoUorVTwkpc"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "oop-q7",
              "topicId": "oop-4-3",
              "year": "PYQ 2026",
              "marks": 6,
              "question": "Write a multithreaded Java program using two threads that prints \"ping\" and \"PONG\" at 1-second intervals.",
              "solution": "class Printer extends Thread {\n  String word;\n  Printer(String w) { this.word = w; }\n  public void run() {\n    for (int i = 0; i < 5; i++) {\n      System.out.println(word);\n      try { Thread.sleep(1000); } catch (InterruptedException e) {}\n    }\n  }\n}\npublic class PingPong {\n  public static void main(String[] args) {\n    new Printer(\"ping\").start();\n    new Printer(\"PONG\").start();\n  }\n}",
              "videos": [
                {
                  "title": "Multithreading in Java (Thread & Runnable) — CodeWithHarry",
                  "url": "https://www.youtube.com/watch?v=YDH7f9dTXAs"
                }
              ]
            },
            {
              "id": "oop-q8",
              "topicId": "oop-4-4",
              "year": "PYQ 2025",
              "marks": 6,
              "question": "Draw and describe the Java Applet Life Cycle. Can init() be called more than once?",
              "solution": "5 Life Cycle Methods (java.applet.Applet):\n1. init(): Born/Initialization state — initializes variables/UI components.\n2. start(): Running state — called after init() and every time user revisits the webpage.\n3. paint(Graphics g): Draws output on applet screen.\n4. stop(): Idle/Stopped state — called when user leaves the page.\n5. destroy(): Dead state — called once before unloading to release resources.\n\nCan init() be called more than once? NO by the browser/applet viewer lifecycle (only once on initial load), unlike start()/stop() which may run repeatedly.",
              "videos": [
                {
                  "title": "Java Applet Introduction & Life Cycle — Easy Engg",
                  "url": "https://www.youtube.com/watch?v=bLVoxxIUpi4"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-oop-m4-1",
              "year": "PYQ 2026",
              "q": "Which interface is implemented to create a thread in Java?",
              "options": [
                "Processor",
                "Executor",
                "Threadable",
                "Runnable"
              ],
              "ans": 3,
              "shortExp": "Implementing java.lang.Runnable (and overriding run()) is the standard interface-based way to create a Java thread.",
              "longExp": "Java provides two ways to create a thread: (1) `extends Thread` and override `run()`, or (2) `implements Runnable`, override `run()`, and pass that Runnable object to `new Thread(obj).start()`. Implementing `Runnable` is preferred because Java does not allow multiple class inheritance—implementing `Runnable` still leaves your class free to `extend` another superclass."
            },
            {
              "id": "ga-oop-m4-2",
              "year": "PYQ 2025 & 2026",
              "q": "What is the purpose of the Thread.sleep(ms) method in Java?",
              "options": [
                "Terminates all threads in the program",
                "Pauses execution of the current thread for a specified duration",
                "Resumes a suspended thread",
                "Permanently releases object locks"
              ],
              "ans": 1,
              "shortExp": "Thread.sleep(ms) moves the currently executing thread into Timed Waiting for 'ms' milliseconds without releasing its locks.",
              "longExp": "`Thread.sleep(long millis)` is a static method that temporarily suspends the currently running thread for the specified milliseconds (entering the Timed Waiting state) and throws the checked `InterruptedException`. Crucially, unlike `wait()`, `sleep()` does NOT release any synchronized monitor locks currently held by the thread."
            },
            {
              "id": "ga-oop-m4-3",
              "year": "PYQ 2025",
              "q": "What is a deadlock in Java multithreading?",
              "options": [
                "A thread running indefinitely in a while(true) loop",
                "All threads completing normally",
                "A thread terminated via interrupt()",
                "Two or more threads blocked forever, each waiting for a lock held by another"
              ],
              "ans": 3,
              "shortExp": "Deadlock occurs when threads hold locks and wait cyclically for each other's locks so none can ever proceed.",
              "longExp": "In Java multithreading, if Thread 1 acquires `synchronized(lockA)` and waits for `lockB`, while Thread 2 simultaneously holds `synchronized(lockB)` and waits for `lockA`, both threads freeze permanently in the BLOCKED state. Preventing deadlock in Java is typically achieved by always acquiring locks in the exact same global order across all threads."
            }
          ]
        }
      ],
      "pyqAnalysis": {
        "yearsCovered": "2025, 2026 (2 Papers — CBS2204 Syllabus)",
        "exactRepeats": [
          "Q2(a)(b)(c) ENTIRE 12-MARK QUESTION REPEATED VERBATIM in 2025 & 2026 (OOP vs Procedural + Platform Independence + public static main())",
          "Group A MCQs repeated verbatim: Constructor, final prevents inheritance, Exception handling, sleep(), Method Overloading",
          "Wrapper Classes, Main Thread, String Immutability & Coding repeated in both years"
        ],
        "canAvoid": [
          "Complex Swing GUI layouts / JOptionPane (0 appearances in 2025–2026; Multithreading alone secures Group E)"
        ]
      },
      "playlists": [
        {
          "title": "OOP in Java Complete — Kunal Kushwaha",
          "url": "https://www.youtube.com/playlist?list=PL9gnSGHSqcno1G3XjUbwzXHL8_EttOuKk",
          "note": "Deep OOP intuition"
        },
        {
          "title": "Java Tutorial for Beginners — Telusko",
          "url": "https://www.youtube.com/playlist?list=PLsyeobzWxl7pe_IiTfNyr55kwJPWbgxB5",
          "note": "Bite-sized topic videos"
        }
      ],
      "videos": [
        {
          "id": "oop-v1",
          "mod": "Prereq",
          "title": "Java Tutorial for Beginners (2-Hr One Shot)",
          "channel": "Apna College",
          "dur": "2h 05m",
          "url": "https://www.youtube.com/watch?v=UmnCZ7-9yDY"
        },
        {
          "id": "oop-v2",
          "mod": "Mod I–II",
          "title": "Java OOPs in One Shot",
          "channel": "Apna College",
          "dur": "1h 06m",
          "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI"
        },
        {
          "id": "oop-v3",
          "mod": "Mod II",
          "title": "StringBuffer & StringBuilder",
          "channel": "Telusko",
          "dur": "6 min",
          "url": "https://www.youtube.com/watch?v=WQ4aA4-MESE"
        },
        {
          "id": "oop-v4",
          "mod": "Mod III",
          "title": "Exception Handling & Custom Exceptions",
          "channel": "Easy Engg",
          "dur": "12 min",
          "url": "https://www.youtube.com/watch?v=EMzgPa4DiUs"
        },
        {
          "id": "oop-v5",
          "mod": "Mod III",
          "title": "Wrapper Classes (Autoboxing & Unboxing)",
          "channel": "Telusko",
          "dur": "8 min",
          "url": "https://www.youtube.com/watch?v=Fyc86kVIePE"
        },
        {
          "id": "oop-v6",
          "mod": "Mod IV",
          "title": "Multithreading in Java",
          "channel": "CodeWithHarry",
          "dur": "14 min",
          "url": "https://www.youtube.com/watch?v=YDH7f9dTXAs"
        },
        {
          "id": "oop-v7",
          "mod": "Mod IV",
          "title": "Java Applet Life Cycle",
          "channel": "Easy Engg",
          "dur": "21 min",
          "url": "https://www.youtube.com/watch?v=bLVoxxIUpi4"
        }
      ],
      "formulas": [
        {
          "title": "public static void main(String[] args)",
          "expr": "public -> JVM accesses outside package | static -> called without object\nvoid -> returns nothing | String[] args -> command-line arguments"
        },
        {
          "title": "Thread Life Cycle & Creation",
          "expr": "New -> Runnable -> Running -> (Blocked / Waiting) -> Terminated\nCreate via: extends Thread OR implements Runnable (preferred)"
        }
      ]
    },
    {
      "id": "cbs2205",
      "code": "CBS2205",
      "short": "Economics",
      "name": "Managerial Economics",
      "icon": "📈",
      "credits": 3,
      "examPattern": "60 Marks | 2.5 hrs | Group A (12×1) + 4 from Groups B–E (12 marks each)",
      "compiledPdf": "CBS2205_Managerial_Economics_Syllabus_and_PYQs_2022_to_2026.pdf",
      "prereqTopics": [
        {
          "id": "eco-p-1",
          "title": "Prerequisite: Economics Basics, Scarcity, Opportunity Cost & Micro vs Macro",
          "note": "Watch first if you have zero prior economics background",
          "videos": [
            {
              "title": "Definition & Concepts of Economics — Dwivedi Guidance",
              "url": "https://www.youtube.com/watch?v=fDrNCwWQth0"
            },
            {
              "title": "Concept of Scarcity & Choice — Dwivedi Guidance",
              "url": "https://www.youtube.com/watch?v=_0O4MLmaaXk"
            },
            {
              "title": "Opportunity Cost Principle — Dwivedi Guidance",
              "url": "https://www.youtube.com/watch?v=pIy0Jq9SPnY"
            },
            {
              "title": "Micro vs Macro Economics — Dwivedi Guidance",
              "url": "https://www.youtube.com/watch?v=n3pzrAjp260"
            }
          ]
        },
        {
          "id": "eco-p-2",
          "title": "Prerequisite: Basic Differentiation for Economics (Deriving MC & Min AVC)",
          "note": "Needed for Module II Cost Function numericals (4/5 years PYQ)",
          "videos": [
            {
              "title": "Deriving AC, MC & AVC from Total Cost Function — ECON MATHS",
              "url": "https://www.youtube.com/watch?v=WVGIHoqem0U"
            },
            {
              "title": "Differentiation of Cost Functions (TC, AC, MC) — TOP CLASSES",
              "url": "https://www.youtube.com/watch?v=0E3OZBhHxMk"
            }
          ]
        }
      ],
      "modules": [
        {
          "id": "eco-m1",
          "shortName": "Module I",
          "name": "Module I: Consumer Behaviour & Demand Analysis",
          "prereqs": [
            "eco-p-1"
          ],
          "topics": [
            {
              "id": "eco-1-1",
              "title": "Managerial Economics Fundamentals, Objectives of Firm & Business Environment",
              "priority": "HIGH",
              "note": "Asked in 2022 & 2024",
              "videos": [
                {
                  "title": "Managerial Economics Unit 1 Quick Revision — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=wTuXmjmOQOs"
                },
                {
                  "title": "Objectives of Business Firms — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=8h4HfZhNw4w"
                },
                {
                  "title": "Business Environment: Economic & Non-Economic — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=8F2E3D0g6no"
                }
              ]
            },
            {
              "id": "eco-1-2",
              "title": "Utility Analysis: Law of DMU & Law of Equi-Marginal Utility",
              "priority": "HIGH",
              "note": "Asked in 2026 + MCQs",
              "videos": [
                {
                  "title": "Law of Diminishing Marginal Utility — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=orFOtVLE0CU"
                },
                {
                  "title": "Law of Equi-Marginal Utility — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=LvNq9jurTbE"
                }
              ]
            },
            {
              "id": "eco-1-3",
              "title": "Indifference Curve, Consumer Equilibrium, PCC, ICC & Price = Income + Substitution Effect",
              "priority": "MUST",
              "note": "Asked in 4/5 years (2022–2025)!",
              "videos": [
                {
                  "title": "Indifference Curve & Consumer's Equilibrium — Rajat Arora",
                  "url": "https://www.youtube.com/watch?v=iEMjgO-mJvw"
                },
                {
                  "title": "Indifference Curve & Price Consumption Curve (PCC) — Shiksha Dham",
                  "url": "https://www.youtube.com/watch?v=gqBnoR_H-8U"
                },
                {
                  "title": "Price Effect = Income Effect + Substitution Effect — Learn to Compete",
                  "url": "https://www.youtube.com/watch?v=3hkIktFTlE4"
                }
              ]
            },
            {
              "id": "eco-1-4",
              "title": "Demand Determinants, Demand Function & Elasticity (Price, Income, Cross)",
              "priority": "MUST",
              "note": "Asked in 2023–2026",
              "videos": [
                {
                  "title": "Demand Analysis, Law of Demand & Elasticity — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=3iZ3SZR1QE8"
                },
                {
                  "title": "Elasticity of Demand (Price, Income, Cross) — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=nrHJ6RHoSbc"
                }
              ]
            },
            {
              "id": "eco-1-5",
              "title": "Demand Estimation & Demand Forecasting Methods",
              "priority": "LOW",
              "note": "Rarely asked in 2022–2026 PYQs",
              "videos": [
                {
                  "title": "Demand Forecasting & Estimation Techniques — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=qpkUhFyneRg"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "eco-q1",
              "topicId": "eco-1-3",
              "year": "PYQ 2022, 2023 & 2024",
              "marks": 6,
              "question": "Prove using Indifference Curve analysis that Price Effect = Income Effect + Substitution Effect (Hicksian decomposition).",
              "solution": "1. Initial equilibrium E1 on budget line AB touching IC1 (consuming X1 of good X).\n2. Price of X falls -> budget line pivots outward to AB1 -> new equilibrium E2 on higher IC2 (consuming X2). Total Price Effect (PE) = X1 to X2.\n3. Draw compensated (hypothetical) budget line CD parallel to AB1 tangent to original IC1 at E3 (consuming X3).\n4. Substitution Effect (SE) = movement along IC1 from E1 → E3 (X1 to X3, always positive for price drop).\n5. Income Effect (IE) = parallel shift from E3 → E2 (X3 to X2).\n6. Therefore, (X2 - X1) = (X3 - X1) + (X2 - X3)  =>  Price Effect = Substitution Effect + Income Effect.",
              "videos": [
                {
                  "title": "Price Effect = Income Effect + Substitution Effect — Learn to Compete",
                  "url": "https://www.youtube.com/watch?v=3hkIktFTlE4"
                },
                {
                  "title": "Indifference Curve & Consumer's Equilibrium — Rajat Arora",
                  "url": "https://www.youtube.com/watch?v=iEMjgO-mJvw"
                }
              ]
            },
            {
              "id": "eco-q2",
              "topicId": "eco-1-4",
              "year": "PYQ 2023 & 2026",
              "marks": 6,
              "question": "(i) Suppose P = 50 - 2Q. Calculate price elasticity of demand at P = 30.\n(ii) Discuss Cross Elasticity for Substitutes, Complements & Unrelated goods.",
              "solution": "(i) At P = 30: 30 = 50 - 2Q => 2Q = 20 => Q = 10.\n    Rewrite Q = 25 - 0.5P => dQ/dP = -0.5.\n    Ed = -(dQ/dP) · (P/Q) = -(-0.5) × (30 / 10) = 1.5 (Elastic Demand, |Ed| > 1).\n\n(ii) Cross Elasticity E_xy = (%ΔQx) / (%ΔPy):\n    - Substitutes (Tea & Coffee): E_xy > 0 (positive)\n    - Complements (Pen & Ink): E_xy < 0 (negative)\n    - Unrelated Goods (Shoes & Sugar): E_xy = 0.",
              "videos": [
                {
                  "title": "Elasticity of Demand (Price, Income, Cross) — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=nrHJ6RHoSbc"
                },
                {
                  "title": "Demand Analysis, Law of Demand & Elasticity — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=3iZ3SZR1QE8"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-eco-m1-1",
              "year": "PYQ 2025",
              "q": "What happens to Total Utility (TU) at the exact point where Marginal Utility (MU) becomes zero?",
              "options": [
                "TU increases",
                "TU is at its maximum (remains momentarily constant)",
                "TU becomes zero",
                "TU becomes negative"
              ],
              "ans": 1,
              "shortExp": "Since MU = ΔTU / ΔQ, when MU = 0, Total Utility reaches its peak (Point of Satiety).",
              "longExp": "According to the Law of Diminishing Marginal Utility: (1) While MU > 0, TU rises at a diminishing rate. (2) When MU = 0, TU reaches its MAXIMUM point (Point of Satiety — consuming one more unit adds zero extra satisfaction). (3) When MU < 0 (negative), TU starts declining. This directly mirrors calculus: a function TU(Q) reaches its maximum where its first derivative MU = d(TU)/dQ = 0."
            },
            {
              "id": "ga-eco-m1-2",
              "year": "PYQ 2025 & 2026",
              "q": "If the demand function is Qd = 50 - 2P, what is the quantity demanded when the price P = 10?",
              "options": [
                "50",
                "30",
                "10",
                "0"
              ],
              "ans": 1,
              "shortExp": "Substitute P = 10 directly into Qd = 50 - 2(10) = 50 - 20 = 30 units.",
              "longExp": "A linear demand function Qd = a - bP shows the inverse relationship between price P and quantity demanded Qd (Law of Demand). Here intercept a = 50 (quantity demanded if free) and slope -b = -2 (every ₹1 rise in price reduces demand by 2 units). At P = 10: Qd = 50 - 2(10) = 50 - 20 = 30 units."
            },
            {
              "id": "ga-eco-m1-3",
              "year": "PYQ 2025",
              "q": "If the demand for Good A increases when the price of Good B rises, Goods A and B are:",
              "options": [
                "Complements",
                "Substitutes",
                "Unrelated goods",
                "Inferior goods"
              ],
              "ans": 1,
              "shortExp": "A positive cross-price relationship (Price of B ↑ ⇒ Demand for A ↑) defines Substitute goods (e.g., Tea & Coffee).",
              "longExp": "Cross Elasticity of Demand measures how quantity demanded of Good A responds to a price change in Good B: E_AB = (%ΔQ_A) / (%ΔP_B).\n- Substitutes (Tea & Coffee): Coffee gets pricier → consumers switch to Tea → E_AB > 0 (positive).\n- Complements (Pen & Ink, Car & Petrol): Petrol gets pricier → car demand falls → E_AB < 0 (negative).\n- Unrelated goods: E_AB = 0."
            }
          ]
        },
        {
          "id": "eco-m2",
          "shortName": "Module II",
          "name": "Module II: Production, Cost & Market Structures",
          "prereqs": [
            "eco-p-2",
            "eco-1-4"
          ],
          "topics": [
            {
              "id": "eco-2-1",
              "title": "Production Function, Law of Variable Proportions & TP/AP/MP Diagram",
              "priority": "MUST",
              "note": "Verbatim in 2025 & 2026 (12 marks!)",
              "videos": [
                {
                  "title": "Law of Variable Proportions (TP, AP, MP) — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=ZjvxYkqkpYw"
                }
              ]
            },
            {
              "id": "eco-2-2",
              "title": "Cost Function Calculus Numericals (TFC, TVC, AFC, AVC, AC, MC & MC cuts AVC at min)",
              "priority": "MUST",
              "note": "Asked in 4/5 years (2022, 2023, 2024, 2026)!",
              "videos": [
                {
                  "title": "Deriving AC, MC & AVC from Total Cost Function — ECON MATHS",
                  "url": "https://www.youtube.com/watch?v=WVGIHoqem0U"
                },
                {
                  "title": "Why MC Cuts AC & AVC at Minimum — Sistachar Academy",
                  "url": "https://www.youtube.com/watch?v=YD4eojnWRF8"
                },
                {
                  "title": "All 7 Cost Concepts Explained — Ingr Nomics",
                  "url": "https://www.youtube.com/watch?v=acvmog553uc"
                }
              ]
            },
            {
              "id": "eco-2-3",
              "title": "Perfect Competition (Short-Run & Long-Run Equilibrium, MC Supply Curve, Shut-down)",
              "priority": "MUST",
              "note": "Asked in 2023, 2024, 2025",
              "videos": [
                {
                  "title": "Short-Run & Long-Run Equilibrium: Perfect Competition — Mini Sethi",
                  "url": "https://www.youtube.com/watch?v=9jRS70OqtU4"
                }
              ]
            },
            {
              "id": "eco-2-4",
              "title": "Monopoly, Monopolistic Competition, Oligopoly & Cartels",
              "priority": "MUST",
              "note": "Asked in 2022–2024 + MCQs every year",
              "videos": [
                {
                  "title": "Market Structures & Pricing Revision — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=jyyh4krZQKQ"
                },
                {
                  "title": "Short-Run & Long-Run Equilibrium: Monopoly — Mini Sethi",
                  "url": "https://www.youtube.com/watch?v=vUz92eWAIV8"
                },
                {
                  "title": "Equilibrium Under Monopolistic Competition — Mini Sethi",
                  "url": "https://www.youtube.com/watch?v=V0ifOLVtM0M"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "eco-q3",
              "topicId": "eco-2-2",
              "year": "PYQ 2023 & 2024 (Verbatim!)",
              "marks": 8,
              "question": "Given TC = 300 + 50Q - 10Q^2 + Q^3: (i) Find TFC, TVC, AVC, AC & MC. (ii) Prove that MC cuts AVC at its minimum point.",
              "solution": "(i) Cost Functions:\n  - TFC = 300  |  TVC = 50Q - 10Q^2 + Q^3\n  - AVC = TVC / Q = 50 - 10Q + Q^2\n  - AC  = TC / Q  = 300/Q + 50 - 10Q + Q^2\n  - MC  = d(TC)/dQ = 50 - 20Q + 3Q^2\n\n(ii) Minimum of AVC:\n  Set d(AVC)/dQ = -10 + 2Q = 0 => Q = 5. (d²AVC/dQ² = 2 > 0 => Minimum!)\n  At Q = 5:\n    AVC(5) = 50 - 50 + 25 = 25\n    MC(5)  = 50 - 100 + 75 = 25\n  Since MC(5) = AVC(5) = 25, the MC curve intersects AVC at its exact minimum point!",
              "videos": [
                {
                  "title": "Deriving AC, MC & AVC from Total Cost Function — ECON MATHS",
                  "url": "https://www.youtube.com/watch?v=WVGIHoqem0U"
                },
                {
                  "title": "Why MC Cuts AC & AVC at Minimum — Sistachar Academy",
                  "url": "https://www.youtube.com/watch?v=YD4eojnWRF8"
                }
              ]
            },
            {
              "id": "eco-q4",
              "topicId": "eco-2-3",
              "year": "PYQ 2025",
              "marks": 12,
              "question": "Explain Short-Run and Long-Run Equilibrium of a firm under Perfect Competition.",
              "solution": "Equilibrium Conditions: (1) MR = MC, and (2) MC cuts MR from below. Under Perfect Competition, Price = AR = MR (horizontal demand curve).\n\n1. Short Run (Fixed # of firms): A firm can earn:\n   - Supernormal Profit (P > AC)\n   - Normal Profit (P = AC)\n   - Loss (AVC <= P < AC) — continues operating\n   - Shut-Down Point (P < AVC) — stops production.\n2. Long Run (Free entry & exit): Supernormal profits attract new firms (shifting supply right, lowering P); losses push firms out (raising P). In equilibrium, ALL firms earn only NORMAL PROFIT at P = AR = MR = LMC = min LAC.",
              "videos": [
                {
                  "title": "Short-Run & Long-Run Equilibrium: Perfect Competition — Mini Sethi",
                  "url": "https://www.youtube.com/watch?v=9jRS70OqtU4"
                },
                {
                  "title": "Market Structures & Pricing Revision — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=jyyh4krZQKQ"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-eco-m2-1",
              "year": "PYQ 2023 & 2024",
              "q": "Among normal short-run cost curves, which curve does NOT have a minimum point (is NOT U-shaped)?",
              "options": [
                "AVC",
                "AC",
                "MC",
                "AFC"
              ],
              "ans": 3,
              "shortExp": "AFC = TFC / Q decreases continuously as output rises, forming a rectangular hyperbola with no minimum point.",
              "longExp": "Short-run AC, AVC, and MC are all U-shaped due to the Law of Variable Proportions (initially falling under increasing returns, then rising under diminishing returns). However, Total Fixed Cost (TFC) is constant regardless of output Q, so Average Fixed Cost (AFC = TFC / Q) continuously falls as Q increases, approaching zero asymptotically without ever touching the X-axis or turning upward—hence it has NO minimum point."
            },
            {
              "id": "ga-eco-m2-2",
              "year": "PYQ 2025",
              "q": "In the long run, firms operating in a Perfectly Competitive market earn:",
              "options": [
                "Supernormal profit",
                "Normal profit",
                "Chronic loss",
                "Zero revenue"
              ],
              "ans": 1,
              "shortExp": "Free entry and exit drive long-run economic profit to zero, leaving all firms with Normal Profit (P = min LAC).",
              "longExp": "Perfect competition assumes free entry and exit of firms in the long run. If existing firms earn supernormal profits (P > LAC), new firms enter, increasing market supply and driving price down until P = min LAC. If firms suffer losses, some exit, shrinking supply and lifting price back up. In long-run equilibrium, every firm earns only Normal Profit (zero economic profit, covering all explicit + implicit opportunity costs)."
            },
            {
              "id": "ga-eco-m2-3",
              "year": "PYQ 2025",
              "q": "Oligopoly is best characterized by:",
              "options": [
                "Many small sellers with identical products",
                "A few large interdependent firms dominating the market",
                "A single seller with no close substitutes",
                "Zero barriers to entry and exit"
              ],
              "ans": 1,
              "shortExp": "Oligopoly consists of a few large firms whose pricing/output decisions heavily affect one another (e.g., telecom, airlines).",
              "longExp": "Compare the 4 market structures:\n1. Perfect Competition: Very large number of sellers, homogeneous product, price taker.\n2. Monopoly: Single seller, unique product, high barriers.\n3. Monopolistic Competition: Many sellers, differentiated products (branding/ads).\n4. Oligopoly: A FEW dominant firms with high barriers to entry and strong mutual interdependence (leading to kinked demand curves, price leadership, or cartels like OPEC)."
            }
          ]
        },
        {
          "id": "eco-m3",
          "shortName": "Module III",
          "name": "Module III: Monetary Policy, RBI & Fiscal Policy",
          "prereqs": [
            "eco-p-1"
          ],
          "topics": [
            {
              "id": "eco-3-1",
              "title": "Components of Money Supply (M1–M4) & Money Multiplier Derivation",
              "priority": "HIGH",
              "note": "12-mark question in 2025",
              "videos": [
                {
                  "title": "Money Supply (M0–M4), Money Multiplier, CRR & SLR — Mrunal Patel",
                  "url": "https://www.youtube.com/watch?v=Og4x5Xz2dJI"
                }
              ]
            },
            {
              "id": "eco-3-2",
              "title": "RBI Monetary Policy Tools (Repo, CRR, SLR, OMO) & Expansionary vs Contractionary",
              "priority": "MUST",
              "note": "Asked EVERY SINGLE YEAR (2022–2026)!",
              "videos": [
                {
                  "title": "RBI Monetary Policy Tools (Repo, CRR, SLR, OMO) — Khan GS Research",
                  "url": "https://www.youtube.com/watch?v=cuEfUi-TgAE"
                },
                {
                  "title": "Expansionary vs Contractionary Monetary Policy — Mrunal Patel",
                  "url": "https://www.youtube.com/watch?v=s9efG6aZd8A"
                }
              ]
            },
            {
              "id": "eco-3-3",
              "title": "Monetary Policy vs Fiscal Policy & Instruments of Fiscal Policy",
              "priority": "MUST",
              "note": "Asked in ALL 5 years (2022–2026)",
              "videos": [
                {
                  "title": "Fiscal Policy Explained — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=WSD4V7fGnyc"
                },
                {
                  "title": "Fiscal Policy vs Monetary Policy — Padhaku Log",
                  "url": "https://www.youtube.com/watch?v=Q4sXx3H-UlY"
                }
              ]
            },
            {
              "id": "eco-3-4",
              "title": "Fiscal Deficit, Plan vs Non-Plan Expenditure, Public Debt & 1991 Tax Reform Committee",
              "priority": "HIGH",
              "note": "Asked in 2023, 2024, 2026",
              "videos": [
                {
                  "title": "Fiscal Deficit, Revenue Deficit & Public Debt — Drishti IAS",
                  "url": "https://www.youtube.com/watch?v=KIF5cst1WBE"
                },
                {
                  "title": "Direct/Indirect Taxes & 1991 Raja Chelliah Tax Reforms — GS Simplified",
                  "url": "https://www.youtube.com/watch?v=VH_jdwZFjAg"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "eco-q5",
              "topicId": "eco-3-2",
              "year": "PYQ 2024 & 2026",
              "marks": 12,
              "question": "Explain Expansionary vs Contractionary Monetary Policy, the RBI tools used (Repo, CRR, SLR, OMO), and when each should be applied.",
              "solution": "1. Expansionary (Cheap Money Policy) — Used during RECESSION / low growth:\n   - RBI lowers Repo Rate, CRR & SLR, and BUYS government securities (OMO).\n   - Increases bank liquidity → lowers interest rates → boosts investment, consumption & GDP.\n2. Contractionary (Dear Money Policy) — Used during HIGH INFLATION:\n   - RBI raises Repo Rate, CRR & SLR, and SELLS government securities (OMO).\n   - Absorbs excess liquidity → raises borrowing costs → cools aggregate demand & controls inflation.",
              "videos": [
                {
                  "title": "RBI Monetary Policy Tools (Repo, CRR, SLR, OMO) — Khan GS Research",
                  "url": "https://www.youtube.com/watch?v=cuEfUi-TgAE"
                },
                {
                  "title": "Expansionary vs Contractionary Monetary Policy — Mrunal Patel",
                  "url": "https://www.youtube.com/watch?v=s9efG6aZd8A"
                }
              ]
            },
            {
              "id": "eco-q6",
              "topicId": "eco-3-3",
              "year": "PYQ 2023, 2024 & 2025",
              "marks": 6,
              "question": "Differentiate between Monetary Policy and Fiscal Policy. What are the 3 key instruments of Fiscal Policy?",
              "solution": "Monetary Policy vs Fiscal Policy:\n- Authority: Central Bank (RBI) vs Central Government (Ministry of Finance).\n- Focus: Money supply, credit availability & interest rates vs Government revenue, spending & deficits.\n- Target: Price stability & liquidity vs Economic growth, welfare & redistribution.\n\n3 Key Fiscal Policy Instruments:\n1. Taxation (Direct & Indirect taxes — raising taxes curbs inflation; cutting taxes stimulates demand).\n2. Government Expenditure (Capital infrastructure & revenue spending).\n3. Public Debt / Borrowing (Domestic & External borrowing to finance fiscal deficit).",
              "videos": [
                {
                  "title": "Fiscal Policy vs Monetary Policy — Padhaku Log",
                  "url": "https://www.youtube.com/watch?v=Q4sXx3H-UlY"
                },
                {
                  "title": "Fiscal Policy Explained — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=WSD4V7fGnyc"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-eco-m3-1",
              "year": "PYQ 2026",
              "q": "The percentage of total deposits that commercial banks are legally required to keep as cash reserves with the RBI is called:",
              "options": [
                "Open Market Operations (OMO)",
                "Repo Rate",
                "Statutory Liquidity Ratio (SLR)",
                "Cash Reserve Ratio (CRR)"
              ],
              "ans": 3,
              "shortExp": "CRR is the fraction of Net Demand and Time Liabilities (NDTL) banks must park in cash directly with the RBI.",
              "longExp": "Distinguish RBI's key quantitative tools:\n- CRR (Cash Reserve Ratio): % of deposits banks MUST keep in cash WITH THE RBI (earns zero interest).\n- SLR (Statutory Liquidity Ratio): % of deposits banks must maintain WITH THEMSELVES in liquid assets (cash, gold, govt securities).\n- Repo Rate: Interest rate at which commercial banks borrow short-term funds from RBI against govt securities.\n- OMO: RBI buying/selling govt bonds in the open market to inject or absorb liquidity."
            },
            {
              "id": "ga-eco-m3-2",
              "year": "PYQ 2026",
              "q": "___ refers to the excess of the government's total expenditure over its total receipts (excluding borrowings) during a financial year:",
              "options": [
                "Deficit Financing",
                "Fiscal Deficit",
                "Balance of Payment",
                "Balance of Trade"
              ],
              "ans": 1,
              "shortExp": "Fiscal Deficit = Total Expenditure - Total Receipts (excluding borrowings), showing the government's total borrowing requirement.",
              "longExp": "Key Union Budget Deficit formulas:\n- Revenue Deficit = Revenue Expenditure - Revenue Receipts.\n- Fiscal Deficit = Total Expenditure (Revenue + Capital) - [Revenue Receipts + Non-Debt Capital Receipts]. It measures exactly how much the government must borrow domestically and externally that year.\n- Primary Deficit = Fiscal Deficit - Interest Payments on past debt."
            },
            {
              "id": "ga-eco-m3-3",
              "year": "PYQ 2023 & 2024",
              "q": "The primary purpose of RBI's Monetary Policy framework in India is to maintain:",
              "options": [
                "Maximum wealth inequality",
                "Fixed foreign exchange rate only",
                "Price stability while keeping in mind the objective of growth",
                "Zero taxation"
              ],
              "ans": 2,
              "shortExp": "Under the RBI Act (Flexible Inflation Targeting), RBI's core mandate is maintaining price stability (controlling inflation) while supporting growth.",
              "longExp": "India adopted the Flexible Inflation Targeting (FIT) framework managed by the Monetary Policy Committee (MPC) headed by the RBI Governor, targeting CPI inflation at 4% (±2%). Thus the primary objective of RBI's monetary policy is maintaining Price Stability (avoiding runaway inflation or deflation) while simultaneously supporting sustainable economic growth."
            }
          ]
        },
        {
          "id": "eco-m4",
          "shortName": "Module IV",
          "name": "Module IV: External Sector, FEMA & Economic Reforms",
          "prereqs": [
            "eco-3-2"
          ],
          "topics": [
            {
              "id": "eco-4-1",
              "title": "FEMA vs FERA & Foreign Trade Policy",
              "priority": "MUST",
              "note": "12-mark question in 2026 + 2022/2025",
              "videos": [
                {
                  "title": "FEMA 1999 & FERA vs FEMA — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=UGM3z46soFg"
                }
              ]
            },
            {
              "id": "eco-4-2",
              "title": "Balance of Payments (BOP), BOT, Current vs Capital Account & Exchange Rate Systems",
              "priority": "MUST",
              "note": "12-mark questions in 2025 & 2026!",
              "videos": [
                {
                  "title": "Balance of Payments & Exchange Rate Systems One-Shot — Next Toppers",
                  "url": "https://www.youtube.com/watch?v=JUDcQ1stlLc"
                }
              ]
            },
            {
              "id": "eco-4-3",
              "title": "New Economic Policy 1991: Liberalisation, Privatisation & Globalisation (LPG)",
              "priority": "MUST",
              "note": "Asked in 4/5 years (2022–2025)!",
              "videos": [
                {
                  "title": "New Industrial Policy 1991 & LPG Reforms — Parmar Clips",
                  "url": "https://www.youtube.com/watch?v=eQUtV06pja4"
                }
              ]
            },
            {
              "id": "eco-4-4",
              "title": "Bonus PYQ Topic: MRTP Act 1969 & Competition Act 2002",
              "priority": "HIGH",
              "note": "12-mark question in 2022, 2023 & 2024",
              "videos": [
                {
                  "title": "MRTP Act 1969: Objectives, Scope & Limitations — Lawbestow",
                  "url": "https://www.youtube.com/watch?v=mcYawQg2dOk"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "eco-q7",
              "topicId": "eco-4-1",
              "year": "PYQ 2026",
              "marks": 12,
              "question": "Explain the role of FEMA (1999) in India and how it differs from the earlier FERA (1973).",
              "solution": "Role of FEMA (Foreign Exchange Management Act, 1999):\n- Facilitates external trade and payments, and promotes orderly development of India's forex market under RBI oversight.\n\nFERA (1973) vs FEMA (1999):\n1. Objective: FERA conserved scarce forex (restrictive); FEMA manages & facilitates forex.\n2. Offense Type: FERA violations were CRIMINAL (imprisonment, non-compoundable); FEMA violations are CIVIL (monetary penalties, compoundable).\n3. Burden of Proof: FERA presumed guilt unless proven innocent; FEMA places burden on enforcement agency.\n4. Context: FERA belonged to pre-1991 closed economy; FEMA aligns with post-1991 LPG reforms.",
              "videos": [
                {
                  "title": "FEMA 1999 & FERA vs FEMA — Dwivedi Guidance",
                  "url": "https://www.youtube.com/watch?v=UGM3z46soFg"
                }
              ]
            },
            {
              "id": "eco-q8",
              "topicId": "eco-4-2",
              "year": "PYQ 2025 & 2026",
              "marks": 12,
              "question": "Explain the components of Balance of Payments (BOP) and compare Fixed, Floating, and Managed Exchange Rate systems.",
              "solution": "BOP Components:\n1. Current Account: Visible trade (exports/imports of goods = BOT), Invisible trade (services like IT/tourism), Primary income (interest/dividends), Unilateral transfers (remittances).\n2. Capital Account: FDI, FPI, External Commercial Borrowings, Banking capital.\n3. Official Reserve Account (RBI forex reserves) balances overall BOP.\n\nExchange Rate Systems:\n- Fixed: Pegged by govt/central bank (stable trade, but requires huge forex reserves).\n- Floating: Purely market demand/supply driven (auto-adjusts BOP, high volatility).\n- Managed Float ('Dirty Float', used by India): Market-driven with RBI intervening to curb extreme volatility.",
              "videos": [
                {
                  "title": "Balance of Payments & Exchange Rate Systems One-Shot — Next Toppers",
                  "url": "https://www.youtube.com/watch?v=JUDcQ1stlLc"
                }
              ]
            },
            {
              "id": "eco-q9",
              "topicId": "eco-4-3",
              "year": "PYQ 2022–2025",
              "marks": 12,
              "question": "When was India's New Economic Policy (NEP) introduced? Explain LPG (Liberalisation, Privatisation, Globalisation) and its impact on India.",
              "solution": "Introduced: July 1991 (triggered by BOP crisis, Gulf War oil shock, high fiscal deficit & inflation).\n\n3 Pillars (LPG):\n1. Liberalisation: Ended License Raj, delicensed industries, lowered tariffs & interest rate controls.\n2. Privatisation: Reduced public-sector reserved industries (17→3), disinvestment in PSUs.\n3. Globalisation: Opened economy to FDI/FPI, Rupee convertibility on current account, global integration.\n\nPositive Impact: Higher GDP growth (6–8%), massive IT/services export boom, rising forex reserves, greater consumer choice & foreign investment.",
              "videos": [
                {
                  "title": "New Industrial Policy 1991 & LPG Reforms — Parmar Clips",
                  "url": "https://www.youtube.com/watch?v=eQUtV06pja4"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-eco-m4-1",
              "year": "PYQ 2026",
              "q": "Which of the following is NOT included in the Current Account of Balance of Payments (BOP)?",
              "options": [
                "Merchandise Trade Balance (exports/imports of goods)",
                "Services trade (IT, tourism, financial services)",
                "Foreign Direct Investment (FDI)",
                "Net income & remittances from abroad"
              ],
              "ans": 2,
              "shortExp": "FDI changes long-term cross-border asset/liability ownership, so it belongs in the Capital Account—not the Current Account.",
              "longExp": "Balance of Payments has two main accounts:\n1. Current Account (non-asset-creating short-term flows): Merchandise goods (Balance of Trade), Services (IT/BPO/tourism), Primary Income (interest/dividends), and Unilateral Transfers (remittances).\n2. Capital Account (changes a country's international assets or liabilities): Foreign Direct Investment (FDI), Foreign Portfolio Investment (FPI), External Commercial Borrowings, and NRI deposits."
            },
            {
              "id": "ga-eco-m4-2",
              "year": "PYQ 2024",
              "q": "What were the primary reasons for introducing India's New Economic Reforms of 1991?",
              "options": [
                "The Gulf War oil-price shock",
                "Severe negative Balance of Payments (forex crisis)",
                "Rising fiscal deficit & high inflation",
                "All of the above"
              ],
              "ans": 3,
              "shortExp": "All three crises converged in 1991—leaving India with barely 2 weeks of forex reserves—triggering the LPG reforms.",
              "longExp": "By mid-1991, India faced a macroeconomic emergency: (1) high fiscal deficits (~8.4% of GDP) and double-digit inflation, (2) the 1990–91 Gulf War caused crude oil import bills to surge and cut Gulf remittances, and (3) severe Balance of Payments deficit depleted foreign exchange reserves to less than 2 weeks of imports. India pledged gold, sought an IMF bailout, and launched the 1991 LPG (Liberalisation, Privatisation, Globalisation) reforms."
            },
            {
              "id": "ga-eco-m4-3",
              "year": "PYQ 2022, 2023 & 2024",
              "q": "Which of the following is a direct outcome of the Globalisation of a country's economy?",
              "options": [
                "Outsourcing",
                "Complete ban on imports",
                "License Raj expansion",
                "Closure of foreign trade"
              ],
              "ans": 0,
              "shortExp": "Globalisation integrates domestic economies with world markets, enabling global supply chains and IT/BPO outsourcing.",
              "longExp": "Globalisation removes barriers to cross-border trade, capital, technology, and services. One of its flagship outcomes—especially transformative for India's economy—is Outsourcing, where multinational companies contract IT, software engineering, R&D, and BPO operations to skilled, cost-competitive markets across borders."
            }
          ]
        }
      ],
      "pyqAnalysis": {
        "yearsCovered": "2022, 2023, 2024, 2025, 2026 (5 Papers)",
        "exactRepeats": [
          "Prove Price Effect = Income Effect + Substitution Effect — repeated in 2022, 2023, 2024",
          "Production Function + TP, AP, MP diagram — verbatim in 2025 & 2026",
          "TC = 300 + 50Q - 10Q² + Q³ (Find TFC, TVC, AVC, AC, MC & prove MC cuts AVC at min) — verbatim in 2023 & 2024!",
          "Monetary vs Fiscal Policy + RBI Tools — repeated in ALL 5 years",
          "NEP 1991 LPG Reforms (4/5 years) & MRTP Act 1969 (2022–2024)"
        ],
        "canAvoid": [
          "Demand Forecasting statistical formulas (0 descriptive questions in 5 years)",
          "Ridgelines & Isoquants (only 4 marks once in 2022)"
        ]
      },
      "playlists": [
        {
          "title": "Managerial Economics Full Lectures — Dwivedi Guidance",
          "url": "https://www.youtube.com/playlist?list=PLsh2FvSr3n7cjVNULjFnVvI_DMVoMYG9o",
          "note": "Best for Modules I & II"
        },
        {
          "title": "Managerial Economics Revision Series — Dwivedi Guidance",
          "url": "https://www.youtube.com/playlist?list=PLCVCd_HMZ6fE",
          "note": "Unit-wise sessions"
        }
      ],
      "videos": [
        {
          "id": "eco-v1",
          "mod": "Prereq",
          "title": "Economics Basics & Cost Differentiation",
          "channel": "Dwivedi / ECON MATHS",
          "dur": "15 min",
          "url": "https://www.youtube.com/watch?v=fDrNCwWQth0"
        },
        {
          "id": "eco-v2",
          "mod": "Mod I",
          "title": "Indifference Curve & Consumer's Equilibrium",
          "channel": "Rajat Arora",
          "dur": "24 min",
          "url": "https://www.youtube.com/watch?v=iEMjgO-mJvw"
        },
        {
          "id": "eco-v3",
          "mod": "Mod I",
          "title": "Price Effect = Income + Substitution Effect",
          "channel": "Learn to Compete",
          "dur": "8 min",
          "url": "https://www.youtube.com/watch?v=3hkIktFTlE4"
        },
        {
          "id": "eco-v4",
          "mod": "Mod II",
          "title": "Law of Variable Proportions (TP, AP, MP)",
          "channel": "Dwivedi Guidance",
          "dur": "15 min",
          "url": "https://www.youtube.com/watch?v=ZjvxYkqkpYw"
        },
        {
          "id": "eco-v5",
          "mod": "Mod II",
          "title": "Deriving AC, MC & AVC from TC",
          "channel": "ECON MATHS",
          "dur": "3 min",
          "url": "https://www.youtube.com/watch?v=WVGIHoqem0U"
        },
        {
          "id": "eco-v6",
          "mod": "Mod II",
          "title": "Perfect Competition Short & Long Run Equilibrium",
          "channel": "Mini Sethi",
          "dur": "9 min",
          "url": "https://www.youtube.com/watch?v=9jRS70OqtU4"
        },
        {
          "id": "eco-v7",
          "mod": "Mod III",
          "title": "RBI Monetary Policy Tools (Repo, CRR, SLR, OMO)",
          "channel": "Khan GS Research",
          "dur": "27 min",
          "url": "https://www.youtube.com/watch?v=cuEfUi-TgAE"
        },
        {
          "id": "eco-v8",
          "mod": "Mod III",
          "title": "Fiscal Policy & Deficit Explained",
          "channel": "Drishti IAS",
          "dur": "15 min",
          "url": "https://www.youtube.com/watch?v=KIF5cst1WBE"
        },
        {
          "id": "eco-v9",
          "mod": "Mod IV",
          "title": "FEMA vs FERA Explained",
          "channel": "Dwivedi Guidance",
          "dur": "13 min",
          "url": "https://www.youtube.com/watch?v=UGM3z46soFg"
        },
        {
          "id": "eco-v10",
          "mod": "Mod IV",
          "title": "Balance of Payments & Exchange Rates",
          "channel": "Next Toppers",
          "dur": "61 min",
          "url": "https://www.youtube.com/watch?v=JUDcQ1stlLc"
        },
        {
          "id": "eco-v11",
          "mod": "Mod IV",
          "title": "LPG Reforms 1991 & MRTP Act",
          "channel": "Parmar Clips",
          "dur": "5 min",
          "url": "https://www.youtube.com/watch?v=eQUtV06pja4"
        }
      ],
      "formulas": [
        {
          "title": "Cost Function Calculus",
          "expr": "TFC = TC(0) | TVC = TC - TFC | AC = TC/Q | AVC = TVC/Q | MC = d(TC)/dQ\nMin AVC occurs where d(AVC)/dQ = 0 (at that Q, MC = AVC)"
        },
        {
          "title": "Elasticity & Equilibrium",
          "expr": "Ed = -(dQ/dP)·(P/Q) | Consumer Eq: MUx/Px = MUy/Py or MRSxy = Px/Py\nFirm Profit Max: MR = MC (MC cuts MR from below)"
        }
      ]
    },
    {
      "id": "mth2205",
      "code": "MTH2205",
      "short": "Statistics",
      "name": "Statistics for Business Systems",
      "icon": "📐",
      "credits": 3,
      "examPattern": "60 Marks | 2.5 hrs | Group A (12×1) + 4 from Groups B–E (12 marks each)",
      "compiledPdf": "MTH2205_Statistics_Syllabus_and_PYQs_2025_to_2026.pdf",
      "prereqTopics": [
        {
          "id": "stat-p-1",
          "title": "Prerequisite: Basic Probability, Expected Value, Variance & Binomial/Poisson Distributions",
          "note": "Essential foundation for MGFs, Chebyshev bounds & Type I/II errors",
          "videos": [
            {
              "title": "Conditional Probability & Bayes Theorem — Pradeep Giri",
              "url": "https://www.youtube.com/watch?v=ZZouuAa_OtA"
            },
            {
              "title": "Binomial Distribution, Mean, Variance & MGF — Dr. Gajendra Purohit",
              "url": "https://www.youtube.com/watch?v=gT26Y_VJmOM"
            }
          ]
        }
      ],
      "modules": [
        {
          "id": "stat-m1",
          "shortName": "Module I",
          "name": "Module I: Single & Bivariate Probability Distributions",
          "prereqs": [
            "stat-p-1"
          ],
          "topics": [
            {
              "id": "stat-1-1",
              "title": "Moment Generating Functions (MGF) — Mean, Variance & Sum of Independent RVs",
              "priority": "MUST",
              "note": "Asked in BOTH 2025 & 2026",
              "videos": [
                {
                  "title": "What is a Moment Generating Function (MGF)? — Iain Explains",
                  "url": "https://www.youtube.com/watch?v=wjwLTNYOuI4"
                },
                {
                  "title": "MGF & Central Moments Solved Examples — Pradeep Giri",
                  "url": "https://www.youtube.com/watch?v=50_00fkUlj0"
                }
              ]
            },
            {
              "id": "stat-1-2",
              "title": "Markov's Inequality & Chebyshev's Inequality (Coin-Toss Bounds)",
              "priority": "MUST",
              "note": "6-mark question in BOTH 2025 & 2026!",
              "videos": [
                {
                  "title": "Chebyshev's Inequality Solved Examples — Dr. Harish Garg",
                  "url": "https://www.youtube.com/watch?v=Qeef0P9Vjws"
                },
                {
                  "title": "Markov's Inequality Solved Examples — Krishna Suri",
                  "url": "https://www.youtube.com/watch?v=vWtzUMwUxmk"
                }
              ]
            },
            {
              "id": "stat-1-3",
              "title": "Joint PMF/PDF, Marginal Distributions, Conditional PDF & Independence",
              "priority": "MUST",
              "note": "12 marks across Q2b & Q3b in BOTH 2025 & 2026!",
              "videos": [
                {
                  "title": "Joint PMF/PDF, Marginal & Independence — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=L0zWnBrjhng"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "stat-q1",
              "topicId": "stat-1-1",
              "year": "PYQ 2025",
              "marks": 6,
              "question": "If the MGF of X is M_X(t) = ((1 + 3e^t) / 4)^10, find the Mean and Variance of X.",
              "solution": "Method 1 (Pattern Recognition — Fast!):\n  Binomial MGF is (q + p·e^t)^n.\n  Comparing: n = 10, p = 3/4 = 0.75, q = 1/4 = 0.25.\n  Mean E[X] = n·p = 10 × 0.75 = 7.5.\n  Variance Var(X) = n·p·q = 10 × 0.75 × 0.25 = 1.875.\n\nMethod 2 (Differentiation):\n  M'(t) = 10((1+3e^t)/4)^9 · (3e^t/4) => E[X] = M'(0) = 10(1)(3/4) = 7.5.\n  M''(0) = 58.125 => Var(X) = M''(0) - (E[X])^2 = 58.125 - 56.25 = 1.875.",
              "videos": [
                {
                  "title": "Binomial Distribution, Mean, Variance & MGF — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=gT26Y_VJmOM"
                },
                {
                  "title": "MGF & Central Moments Solved Examples — Pradeep Giri",
                  "url": "https://www.youtube.com/watch?v=50_00fkUlj0"
                }
              ]
            },
            {
              "id": "stat-q2",
              "topicId": "stat-1-2",
              "year": "PYQ 2026",
              "marks": 6,
              "question": "Show by Chebyshev's inequality that in 2000 throws of a fair coin, the probability that the number of heads lies between 900 and 1100 is at least 19/20.",
              "solution": "Let X ~ Binomial(n = 2000, p = 0.5).\n1. Mean μ = np = 2000 × 0.5 = 1000.\n2. Variance σ^2 = npq = 2000 × 0.5 × 0.5 = 500  =>  σ = √500.\n3. We want P(900 < X < 1100) = P(|X - 1000| < 100).\n4. Chebyshev's Inequality: P(|X - μ| < c) >= 1 - σ^2 / c^2.\n5. Substitute c = 100, σ^2 = 500:\n   P(|X - 1000| < 100) >= 1 - (500 / 100^2) = 1 - (500 / 10000) = 1 - 1/20 = 19/20.  (Hence proved!)",
              "videos": [
                {
                  "title": "Chebyshev's Inequality Solved Examples — Dr. Harish Garg",
                  "url": "https://www.youtube.com/watch?v=Qeef0P9Vjws"
                },
                {
                  "title": "Chebyshev's Theorem Step-by-Step — Organic Chemistry Tutor",
                  "url": "https://www.youtube.com/watch?v=ZXq0ygaZuwg"
                }
              ]
            },
            {
              "id": "stat-q3",
              "topicId": "stat-1-3",
              "year": "PYQ 2026",
              "marks": 6,
              "question": "Given joint PDF f(x, y) = e^(-(x+y)) for x >= 0, y >= 0 (0 otherwise): (i) Find marginal PDFs of X and Y. (ii) Compute P(X >= 1) and P(X <= Y).",
              "solution": "(i) Marginal PDFs:\n  f_X(x) = ∫(0 to ∞) e^(-x)·e^(-y) dy = e^(-x) · [-e^(-y)]_0^∞ = e^(-x)  (x >= 0).\n  By symmetry, f_Y(y) = e^(-y)  (y >= 0).  (X and Y are independent Exponential(1)!)\n\n(ii) Probabilities:\n  - P(X >= 1) = ∫(1 to ∞) e^(-x) dx = e^(-1) ≈ 0.3679.\n  - P(X <= Y) = ∫(0 to ∞) [∫(0 to y) e^(-x) dx] e^(-y) dy = ∫(0 to ∞) (1 - e^(-y)) e^(-y) dy = 1 - 1/2 = 0.5 (also obvious by symmetry!).",
              "videos": [
                {
                  "title": "Joint PMF/PDF, Marginal & Independence — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=L0zWnBrjhng"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-stat-m1-1",
              "year": "PYQ 2026",
              "q": "If X and Y are two independent random variables and Z = X + Y, then the Moment Generating Function M_Z(t) equals:",
              "options": [
                "M_X(t) · M_Y(t)",
                "M_X(t) + M_Y(t)",
                "M_X(t)",
                "M_Y(t)"
              ],
              "ans": 0,
              "shortExp": "For independent X and Y, M_(X+Y)(t) = E[e^(tX)·e^(tY)] = E[e^(tX)]·E[e^(tY)] = M_X(t)·M_Y(t).",
              "longExp": "By definition, M_Z(t) = E[e^(tZ)] = E[e^(t(X+Y))] = E[e^(tX) · e^(tY)]. Because X and Y are statistically INDEPENDENT, the expectation of a product of functions of X and Y factors into the product of expectations: E[e^(tX)] · E[e^(tY)] = M_X(t) · M_Y(t). This multiplicative property makes MGFs super useful for finding the distribution of sums of independent random variables (e.g., sum of independent Poissons or Normals)."
            },
            {
              "id": "ga-stat-m1-2",
              "year": "PYQ 2026",
              "q": "Let X ~ Binomial(n = 8, p = 1/2). What is the value of Var(-3X - 5)?",
              "options": [
                "-6",
                "-18",
                "18",
                "6"
              ],
              "ans": 2,
              "shortExp": "Var(X) = np(1-p) = 8(0.5)(0.5) = 2; Var(-3X - 5) = (-3)² · Var(X) = 9 × 2 = 18.",
              "longExp": "Step 1: For a Binomial(n, p) random variable, Variance = n·p·(1 - p) = 8 × (1/2) × (1/2) = 2.\nStep 2: Apply the variance linear transformation property: Var(aX + b) = a² · Var(X). Adding or subtracting a constant (-5) merely shifts the distribution without changing its spread, and scaling by a = -3 multiplies variance by (-3)² = +9 (variance is ALWAYS non-negative!).\nStep 3: Var(-3X - 5) = 9 × 2 = 18."
            },
            {
              "id": "ga-stat-m1-3",
              "year": "PYQ 2026",
              "q": "A Poisson random variable X satisfies P(X = 1) = P(X = 2). What is P(X = 0)?",
              "options": [
                "1/e",
                "e²",
                "1/e²",
                "1"
              ],
              "ans": 2,
              "shortExp": "Setting λe^(-λ)/1! = λ²e^(-λ)/2! gives λ = 2, so P(X = 0) = e^(-λ) = e^(-2) = 1/e².",
              "longExp": "The Poisson PMF is P(X = k) = (λ^k · e^(-λ)) / k!.\nGiven P(1) = P(2):\n  (λ^1 · e^(-λ)) / 1! = (λ^2 · e^(-λ)) / 2!\nCancel e^(-λ) and λ (since λ > 0):\n  1 = λ / 2  =>  λ = 2.\nNow substitute k = 0 and λ = 2:\n  P(X = 0) = (2^0 · e^(-2)) / 0! = e^(-2) = 1 / e²."
            }
          ]
        },
        {
          "id": "stat-m2",
          "shortName": "Module II",
          "name": "Module II: Correlation & Regression Analysis",
          "prereqs": [
            "stat-p-1"
          ],
          "topics": [
            {
              "id": "stat-2-1",
              "title": "Karl Pearson Correlation & Spearman's Rank Correlation",
              "priority": "MUST",
              "note": "Asked in BOTH 2025 & 2026",
              "videos": [
                {
                  "title": "Spearman's Rank Correlation Coefficient — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=4GngL9GSzCk"
                },
                {
                  "title": "Karl Pearson Correlation Coefficient — Pradeep Giri",
                  "url": "https://www.youtube.com/watch?v=BA1iyzRFGzo"
                }
              ]
            },
            {
              "id": "stat-2-2",
              "title": "Two Regression Lines (Least Squares, Identifying y-on-x vs x-on-y, Means, r)",
              "priority": "MUST",
              "note": "Asked in BOTH 2025 & 2026",
              "videos": [
                {
                  "title": "Linear Regression Lines & Regression Coefficients — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=QAEZOhE13Wg"
                }
              ]
            },
            {
              "id": "stat-2-3",
              "title": "Multiple Linear Regression (Normal Equations for x1 on x2, x3)",
              "priority": "MUST",
              "note": "Asked in BOTH 2025 & 2026 (Q5b)!",
              "videos": [
                {
                  "title": "Multiple Linear Regression Normal Equations — Dr. Parveen Kalsi",
                  "url": "https://www.youtube.com/watch?v=9HY1GMuI-2A"
                },
                {
                  "title": "Linear Regression Normal Equation Solved Example — Engineering Wing",
                  "url": "https://www.youtube.com/watch?v=jc3m-lS59Xs"
                }
              ]
            },
            {
              "id": "stat-2-4",
              "title": "Multiple & Partial Correlation, Standard Error of Estimate",
              "priority": "LOW",
              "note": "0 appearances in 2025–2026",
              "videos": [
                {
                  "title": "Partial & Multiple Correlation — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=rX8tpwbsdgM"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "stat-q4",
              "topicId": "stat-2-2",
              "year": "PYQ 2025 & 2026",
              "marks": 6,
              "question": "If x = 4y + 5 (x on y) and y = kx + 4 (y on x) are two regression lines, find the valid interval for k. If k = 1/16, find mean of x, mean of y, and r_xy.",
              "solution": "1. Slopes: b_xy = 4 (positive), b_yx = k.\n   Since b_xy and b_yx must share the same sign AND 0 <= b_xy · b_yx <= 1:\n   0 <= 4k <= 1  =>  0 <= k <= 1/4.\n2. When k = 1/16:\n   - Correlation: r_xy = +√(4 × 1/16) = +√(1/4) = +0.5.\n   - Means (intersection of both lines): Substitute y = (1/16)x + 4 into x = 4y + 5:\n     x = 4((1/16)x + 4) + 5 = (1/4)x + 21  =>  (3/4)x = 21  =>  x̄ = 28.\n     ȳ = (28 / 16) + 4 = 1.75 + 4 = 5.75.",
              "videos": [
                {
                  "title": "Linear Regression Lines & Regression Coefficients — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=QAEZOhE13Wg"
                }
              ]
            },
            {
              "id": "stat-q5",
              "topicId": "stat-2-3",
              "year": "PYQ 2025 & 2026",
              "marks": 6,
              "question": "Explain how to find the Multiple Linear Regression plane x1 = a + b·x2 + c·x3 using the 3 Normal Equations.",
              "solution": "Model: x1 = a + b·x2 + c·x3.\nMinimize Σ(x1 - a - b·x2 - c·x3)^2 by setting partial derivatives w.r.t. a, b, c to 0 -> gives the 3 Normal Equations:\n  1) Σx1 = n·a + b·Σx2 + c·Σx3\n  2) Σ(x1·x2) = a·Σx2 + b·Σ(x2^2) + c·Σ(x2·x3)\n  3) Σ(x1·x3) = a·Σx3 + b·Σ(x2·x3) + c·Σ(x3^2)\nStep: Build a table of columns (x1, x2, x3, x2^2, x3^2, x1x2, x1x3, x2x3), sum each column, solve the 3×3 linear system for (a, b, c), and plug in target (x2, x3) to predict x1!",
              "videos": [
                {
                  "title": "Multiple Linear Regression Normal Equations — Dr. Parveen Kalsi",
                  "url": "https://www.youtube.com/watch?v=9HY1GMuI-2A"
                },
                {
                  "title": "Linear Regression Normal Equation Solved Example — Engineering Wing",
                  "url": "https://www.youtube.com/watch?v=jc3m-lS59Xs"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-stat-m2-1",
              "year": "PYQ 2025 & 2026",
              "q": "If bivariate variables (x, y) and (u, v) satisfy x = -2u + 4 and y = 3v - 6, then the correlation coefficient r_xy equals:",
              "options": [
                "r_uv",
                "-r_uv",
                "6 r_uv",
                "-6 r_uv"
              ],
              "ans": 1,
              "shortExp": "Correlation is invariant to origin and magnitude of scale—only the signs of the multipliers matter (-2 and +3 have opposite signs ⇒ r_xy = -r_uv).",
              "longExp": "Pearson's correlation coefficient r = Cov(x, y) / (σ_x · σ_y) is dimensionless. Under linear transformations x = a·u + b and y = c·v + d:\n- Cov(x, y) = a·c·Cov(u, v)\n- σ_x = |a|·σ_u and σ_y = |c|·σ_v.\nTherefore, r_xy = (a·c / |a·c|) · r_uv = sign(a·c) · r_uv! Shifts (+4, -6) and magnitudes (2, 3) cancel completely. Since a = -2 (negative) and c = +3 (positive), a·c = -6 < 0 ⇒ r_xy = -r_uv."
            },
            {
              "id": "ga-stat-m2-2",
              "year": "PYQ 2025",
              "q": "If r_xy = 0.6, σ_x = 3, σ_y = 4, x̄ = 13, ȳ = 17, what is the regression line of 'y on x'?",
              "options": [
                "40x - 18y = 214",
                "8x - 10y + 66 = 0",
                "18x - 40y = 214",
                "10x - 8y + 66 = 0"
              ],
              "ans": 1,
              "shortExp": "b_yx = r(σ_y/σ_x) = 0.6(4/3) = 0.8. Plugging into y - 17 = 0.8(x - 13) yields 8x - 10y + 66 = 0.",
              "longExp": "The regression line of 'y on x' is: y - ȳ = b_yx · (x - x̄), where slope b_yx = r · (σ_y / σ_x).\nStep 1: b_yx = 0.6 × (4 / 3) = 0.8 = 8/10.\nStep 2: y - 17 = 0.8(x - 13) = 0.8x - 10.4.\nStep 3: Multiply by 10 to clear decimals: 10y - 170 = 8x - 104 ⇒ 8x - 10y + 66 = 0.\n(Tip: Don't confuse 'y on x' slope r·σ_y/σ_x with 'x on y' slope r·σ_x/σ_y!)"
            }
          ]
        },
        {
          "id": "stat-m3",
          "shortName": "Module III",
          "name": "Module III: Sampling Distributions, Estimation & Hypothesis Testing",
          "prereqs": [
            "stat-p-1"
          ],
          "topics": [
            {
              "id": "stat-3-1",
              "title": "Sampling Distribution of Mean & Variance + Central Limit Theorem",
              "priority": "MUST",
              "note": "Asked in 2026 + MCQs",
              "videos": [
                {
                  "title": "Sampling & Types of Sampling — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=-WfQ-T6Sd7s"
                },
                {
                  "title": "Central Limit Theorem — Gate Smashers",
                  "url": "https://www.youtube.com/watch?v=NJsK7wvDk6E"
                }
              ]
            },
            {
              "id": "stat-3-2",
              "title": "Point & Interval Estimation (95% / 99% Confidence Intervals)",
              "priority": "MUST",
              "note": "Asked in BOTH 2025 & 2026",
              "videos": [
                {
                  "title": "Confidence Intervals Solved Example — 5 Minutes Engg",
                  "url": "https://www.youtube.com/watch?v=0Kmc--WA-Do"
                }
              ]
            },
            {
              "id": "stat-3-3",
              "title": "Hypothesis Testing: Type-I (α) & Type-II (β) Error Probabilities",
              "priority": "MUST",
              "note": "EXACT coin-toss question repeated verbatim in 2025 & 2026!",
              "videos": [
                {
                  "title": "Hypothesis Testing: Type I & Type II Error — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=Dn0sx0aRQ_E"
                }
              ]
            },
            {
              "id": "stat-3-4",
              "title": "Single-Sample Z-Test & t-Test",
              "priority": "HIGH",
              "note": "Asked in 2025 (Q7b) + MCQs",
              "videos": [
                {
                  "title": "Large Sample Z-Test for Mean — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=oX0YXojQwEc"
                },
                {
                  "title": "Student's t-Test for Population Mean — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=D8l8lmbPQt4"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "stat-q6",
              "topicId": "stat-3-2",
              "year": "PYQ 2026",
              "marks": 6,
              "question": "A random sample of size n = 11 from N(μ, σ^2 = 9.9) has Σx_i = 132. Find the 95% Confidence Interval for μ.",
              "solution": "1. Sample mean x̄ = 132 / 11 = 12.\n2. Standard Error SE = √(σ^2 / n) = √(9.9 / 11) = √0.9 ≈ 0.9487.\n3. For 95% CI (σ known), z_(0.025) = 1.96.\n4. Margin of Error = 1.96 × 0.9487 ≈ 1.859.\n5. 95% CI = 12 ± 1.859 = (10.141, 13.859).",
              "videos": [
                {
                  "title": "Confidence Intervals Solved Example — 5 Minutes Engg",
                  "url": "https://www.youtube.com/watch?v=0Kmc--WA-Do"
                }
              ]
            },
            {
              "id": "stat-q7",
              "topicId": "stat-3-3",
              "year": "PYQ 2025 & 2026 (Verbatim!)",
              "marks": 6,
              "question": "H0: p = 0.5 is rejected in favor of H1: p = 0.6 if 10 coin tosses result in 7 or more heads. Calculate probabilities of Type-I (α) and Type-II (β) errors.",
              "solution": "Rejection Region: X >= 7 (X ~ Binomial(n=10, p)).\n1. Type-I Error α = P(X >= 7 | p = 0.5):\n   = [C(10,7) + C(10,8) + C(10,9) + C(10,10)] × (0.5)^10\n   = (120 + 45 + 10 + 1) / 1024 = 176 / 1024 ≈ 0.1719.\n\n2. Type-II Error β = P(X <= 6 | p = 0.6) = 1 - P(X >= 7 | p = 0.6):\n   P(X >= 7 | p=0.6) = 120(0.6)^7(0.4)^3 + 45(0.6)^8(0.4)^2 + 10(0.6)^9(0.4) + (0.6)^10\n                     ≈ 0.2150 + 0.1209 + 0.0403 + 0.0060 = 0.3823.\n   β = 1 - 0.3823 = 0.6177.",
              "videos": [
                {
                  "title": "Hypothesis Testing: Type I & Type II Error — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=Dn0sx0aRQ_E"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-stat-m3-1",
              "year": "PYQ 2026",
              "q": "According to the Central Limit Theorem (CLT), the sampling distribution of the sample mean approaches a Normal distribution as:",
              "options": [
                "The number of samples is large enough",
                "The sample size n is large enough",
                "The population size is large enough",
                "The population standard deviation is large enough"
              ],
              "ans": 1,
              "shortExp": "CLT states that as the SAMPLE SIZE n grows large (typically n >= 30), the distribution of x̄ approaches N(μ, σ²/n).",
              "longExp": "A very common exam trap is confusing 'number of samples' with 'sample size n'. The Central Limit Theorem says that if you draw a random sample of size n from ANY population with finite mean μ and variance σ², as the SAMPLE SIZE n becomes sufficiently large (rule of thumb: n ≥ 30), the standardized sample mean (x̄ - μ)/(σ/√n) converges to the Standard Normal distribution N(0, 1)—regardless of how skewed the original population is."
            },
            {
              "id": "ga-stat-m3-2",
              "year": "PYQ 2025",
              "q": "In Hypothesis Testing, a Type I Error (α) is committed when:",
              "options": [
                "A false null hypothesis is rejected",
                "A true null hypothesis is rejected",
                "A false null hypothesis is accepted",
                "A true null hypothesis is accepted"
              ],
              "ans": 1,
              "shortExp": "Type I Error (α, false positive) = rejecting H0 when H0 is actually TRUE.",
              "longExp": "Remember the 2×2 Hypothesis Testing Decision Matrix:\n- H0 is TRUE & we Reject H0 ⇒ TYPE I ERROR (probability = α, the significance level, like 'convicting an innocent person').\n- H0 is FALSE & we Fail to Reject H0 ⇒ TYPE II ERROR (probability = β, like 'letting a guilty person go free').\n- H0 is FALSE & we Reject H0 ⇒ Correct Decision! Probability = 1 - β (called the Power of the test)."
            }
          ]
        },
        {
          "id": "stat-m4",
          "shortName": "Module IV",
          "name": "Module IV: Two-Sample Tests, Chi-Square & ANOVA",
          "prereqs": [
            "stat-3-3",
            "stat-3-4"
          ],
          "topics": [
            {
              "id": "stat-4-1",
              "title": "Two-Sample Tests for Means (Z-test / Pooled t-test)",
              "priority": "HIGH",
              "note": "Asked in 2025 Q8a + MCQs",
              "videos": [
                {
                  "title": "Large Sample Z-Test for Mean — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=oX0YXojQwEc"
                },
                {
                  "title": "Student's t-Test for Population Mean — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=D8l8lmbPQt4"
                }
              ]
            },
            {
              "id": "stat-4-2",
              "title": "Two-Sample Test for Variance (F-Test)",
              "priority": "MUST",
              "note": "Asked in BOTH 2025 & 2026!",
              "videos": [
                {
                  "title": "F-Test (Two-Sample Variance Ratio Test) — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=t-P-Jc4mQSY"
                }
              ]
            },
            {
              "id": "stat-4-3",
              "title": "Chi-Square Test for Goodness-of-Fit & Population Variance",
              "priority": "HIGH",
              "note": "Asked in 2025 Q8b + MCQs",
              "videos": [
                {
                  "title": "Chi-Square Test for Goodness of Fit — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=s_cPvnU72g4"
                },
                {
                  "title": "Chi-Square Test for Population Variance — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=BdQVjQAxgjs"
                }
              ]
            },
            {
              "id": "stat-4-4",
              "title": "One-Way ANOVA & Two-Way ANOVA (Full ANOVA Table)",
              "priority": "MUST",
              "note": "Two-Way ANOVA asked in BOTH 2025 & 2026; One-Way in 2026!",
              "videos": [
                {
                  "title": "One-Way ANOVA (CRD) Explained — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=foDm8FeT2hg"
                },
                {
                  "title": "Two-Way ANOVA (RBD) Full Solved Example — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=YJ9agp96dQU"
                }
              ]
            }
          ],
          "questions": [
            {
              "id": "stat-q8",
              "topicId": "stat-4-2",
              "year": "PYQ 2025 & 2026",
              "marks": 6,
              "question": "Two independent samples: Women (n1 = 41, s1^2 = 120) and Men (n2 = 31, s2^2 = 80). Test at α = 5% whether women have greater variance in attitude than men.",
              "solution": "1. Hypotheses: H0: σ1^2 = σ2^2  vs  H1: σ1^2 > σ2^2 (Right-tailed F-test).\n2. Test Statistic: F_calc = s1^2 / s2^2 = 120 / 80 = 1.50.\n3. Degrees of freedom: df1 = 41 - 1 = 40, df2 = 31 - 1 = 30.\n4. Critical Value from F-table at α = 0.05: F_crit(40, 30) ≈ 1.79.\n5. Decision: Since F_calc (1.50) < F_crit (1.79), we FAIL TO REJECT H0 — the difference in variance is NOT statistically significant at 5%.",
              "videos": [
                {
                  "title": "F-Test (Two-Sample Variance Ratio Test) — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=t-P-Jc4mQSY"
                }
              ]
            },
            {
              "id": "stat-q9",
              "topicId": "stat-4-4",
              "year": "PYQ 2025 & 2026",
              "marks": 6,
              "question": "Outline the exact step-by-step computation table for Two-Way ANOVA (r rows, c columns) at 5% level of significance.",
              "solution": "1. Compute Grand Total T = Σx_ij and Correction Factor CF = T^2 / (r·c).\n2. Sum of Squares:\n   - SST (Total) = Σ(x_ij^2) - CF  |  df = rc - 1\n   - SSR (Rows) = (1/c)·Σ(RowTotal^2) - CF  |  df = r - 1\n   - SSC (Cols) = (1/r)·Σ(ColTotal^2) - CF  |  df = c - 1\n   - SSE (Error) = SST - SSR - SSC  |  df = (r - 1)(c - 1)\n3. Mean Squares: MSR = SSR/(r-1), MSC = SSC/(c-1), MSE = SSE/[(r-1)(c-1)].\n4. F-Ratios: F_row = MSR / MSE (compare with F_0.05(r-1, (r-1)(c-1))); F_col = MSC / MSE (compare with F_0.05(c-1, (r-1)(c-1))).\n5. Reject H0 if F_calc > F_crit!",
              "videos": [
                {
                  "title": "Two-Way ANOVA (RBD) Full Solved Example — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=YJ9agp96dQU"
                },
                {
                  "title": "One-Way ANOVA (CRD) Explained — Dr. Gajendra Purohit",
                  "url": "https://www.youtube.com/watch?v=foDm8FeT2hg"
                }
              ]
            }
          ],
          "groupAQuestions": [
            {
              "id": "ga-stat-m4-1",
              "year": "PYQ 2026",
              "q": "Goodness of Fit of an observed frequency distribution to a theoretical distribution is tested using:",
              "options": [
                "Z-test",
                "t-test",
                "F-test",
                "Chi-Square (χ²) test"
              ],
              "ans": 3,
              "shortExp": "Pearson's Chi-Square test compares observed (O) vs expected (E) counts via χ² = Σ[(O - E)² / E].",
              "longExp": "Each major test has a distinct role:\n- Z-test / t-test: Compare 1 or 2 population means.\n- F-test: Compare 2 population variances OR 3+ means in ANOVA.\n- Chi-Square (χ²) Goodness-of-Fit Test: Tests whether categorical observed counts O_i match expected theoretical counts E_i (e.g., testing if a die is fair or if births follow Binomial(5, 0.5)) using χ² = Σ[(O_i - E_i)² / E_i] with df = k - 1 - (estimated parameters)."
            },
            {
              "id": "ga-stat-m4-2",
              "year": "PYQ 2026",
              "q": "In a Two-Way ANOVA (without replication) with r rows and c columns, what are the degrees of freedom for Error Sum of Squares (SSE)?",
              "options": [
                "(r - 1)(c - 1)",
                "r - 1",
                "c - 1",
                "rc - 1"
              ],
              "ans": 0,
              "shortExp": "Total df (rc - 1) minus Row df (r - 1) minus Column df (c - 1) leaves Error df = (r - 1)(c - 1).",
              "longExp": "In Two-Way ANOVA (Randomized Block Design) with r rows and c columns, there are N = r·c total observations, so:\n- Total df = rc - 1\n- Between Rows (Blocks) df = r - 1\n- Between Columns (Treatments) df = c - 1\n- Error (Residual) df = (rc - 1) - (r - 1) - (c - 1) = rc - r - c + 1 = (r - 1)(c - 1). You divide SSE by (r - 1)(c - 1) to compute MSE, which is the denominator for both F-ratios!"
            },
            {
              "id": "ga-stat-m4-3",
              "year": "PYQ 2025",
              "q": "Two independent samples of sizes n1 = 25 and n2 = 35 are drawn from normal populations with equal unknown variances. The degrees of freedom for the pooled t-test is:",
              "options": [
                "58",
                "59",
                "60",
                "61"
              ],
              "ans": 0,
              "shortExp": "For a two-sample equal-variance (pooled) t-test, df = n1 + n2 - 2 = 25 + 35 - 2 = 58.",
              "longExp": "When comparing two independent population means with unknown but equal variances, we estimate two separate sample means (x̄1 and x̄2) to compute the pooled variance s_p². Each estimated mean costs 1 degree of freedom, so:\ndf = (n1 - 1) + (n2 - 1) = n1 + n2 - 2 = 25 + 35 - 2 = 58."
            }
          ]
        }
      ],
      "pyqAnalysis": {
        "yearsCovered": "2025, 2026 (2 Papers — MTH2205 Syllabus)",
        "exactRepeats": [
          "Type-I & Type-II Error coin-toss problem (H0: p=0.5 vs H1: p=0.6, reject if >=7 heads in 10 trials) — VERBATIM in 2025 & 2026!",
          "Locked Group Template: Group B = Chebyshev + Joint PDF/PMF + MGF; Group C = Rank Correlation + Regression Lines + Multiple Linear Regression; Group D = CI + Type I/II Error; Group E = F-Test + Two-Way ANOVA!"
        ],
        "canAvoid": [
          "Partial & Multiple Correlation formulas (not asked in 2025 or 2026)"
        ]
      },
      "playlists": [
        {
          "title": "Statistics & Probability 2.0 — Dr. Gajendra Purohit",
          "url": "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJPF-4HphQQ8OceDtqhlSW8",
          "note": "Covers entire MTH2205 syllabus"
        }
      ],
      "videos": [
        {
          "id": "stat-v1",
          "mod": "Mod I",
          "title": "Moment Generating Functions (MGF)",
          "channel": "Pradeep Giri",
          "dur": "19 min",
          "url": "https://www.youtube.com/watch?v=50_00fkUlj0"
        },
        {
          "id": "stat-v2",
          "mod": "Mod I",
          "title": "Chebyshev's Inequality Solved Examples",
          "channel": "Dr. Harish Garg",
          "dur": "13 min",
          "url": "https://www.youtube.com/watch?v=Qeef0P9Vjws"
        },
        {
          "id": "stat-v3",
          "mod": "Mod I",
          "title": "Joint PMF/PDF & Independence",
          "channel": "Dr. Gajendra Purohit",
          "dur": "21 min",
          "url": "https://www.youtube.com/watch?v=L0zWnBrjhng"
        },
        {
          "id": "stat-v4",
          "mod": "Mod II",
          "title": "Spearman's Rank Correlation",
          "channel": "Dr. Gajendra Purohit",
          "dur": "17 min",
          "url": "https://www.youtube.com/watch?v=4GngL9GSzCk"
        },
        {
          "id": "stat-v5",
          "mod": "Mod II",
          "title": "Linear Regression Lines",
          "channel": "Dr. Gajendra Purohit",
          "dur": "25 min",
          "url": "https://www.youtube.com/watch?v=QAEZOhE13Wg"
        },
        {
          "id": "stat-v6",
          "mod": "Mod II",
          "title": "Multiple Linear Regression Normal Equations",
          "channel": "Dr. Parveen Kalsi",
          "dur": "7 min",
          "url": "https://www.youtube.com/watch?v=9HY1GMuI-2A"
        },
        {
          "id": "stat-v7",
          "mod": "Mod III",
          "title": "Confidence Intervals Solved Example",
          "channel": "5 Minutes Engg",
          "dur": "6 min",
          "url": "https://www.youtube.com/watch?v=0Kmc--WA-Do"
        },
        {
          "id": "stat-v8",
          "mod": "Mod III",
          "title": "Hypothesis Testing: Type I & Type II Error",
          "channel": "Dr. Gajendra Purohit",
          "dur": "39 min",
          "url": "https://www.youtube.com/watch?v=Dn0sx0aRQ_E"
        },
        {
          "id": "stat-v9",
          "mod": "Mod IV",
          "title": "F-Test (Variance Ratio Test)",
          "channel": "Dr. Gajendra Purohit",
          "dur": "31 min",
          "url": "https://www.youtube.com/watch?v=t-P-Jc4mQSY"
        },
        {
          "id": "stat-v10",
          "mod": "Mod IV",
          "title": "One-Way & Two-Way ANOVA Full Solved",
          "channel": "Dr. Gajendra Purohit",
          "dur": "40 min",
          "url": "https://www.youtube.com/watch?v=YJ9agp96dQU"
        }
      ],
      "formulas": [
        {
          "title": "MGF, Markov & Chebyshev",
          "expr": "M_X(t) = E[e^(tX)] | Markov: P(X >= a) <= E[X]/a\nChebyshev: P(|X - μ| < kσ) >= 1 - 1/k²"
        },
        {
          "title": "Regression, CI & ANOVA df",
          "expr": "r² = b_yx · b_xy (0 <= r² <= 1) | CI: x̄ ± z_(α/2)·(σ/√n)\nTwo-Way ANOVA (r×c): df_row = r-1, df_col = c-1, df_err = (r-1)(c-1)"
        }
      ]
    }
  ]
};
