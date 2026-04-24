const testCases = [
  {
    name: "Test 1: Basic Tree",
    input: {
      data: ["A->B", "A->C", "B->D"]
    },
    expectedOutput: {
      hierarchies: [
        {
          root: "A",
          tree: {
            A: {
              B: { D: {} },
              C: {}
            }
          },
          depth: 3
        }
      ],
      invalid_entries: [],
      duplicate_edges: [],
      summary: {
        total_trees: 1,
        total_cycles: 0,
        largest_tree_root: "A"
      }
    }
  },
  {
    name: "Test 2: Invalid Entries",
    input: {
      data: ["A->B", "hello", "1->2", "AB->C", "A-B", "A->", "A->A"]
    },
    expectedOutput: {
      hierarchies: [
        {
          root: "A",
          tree: { A: { B: {} } },
          depth: 2
        }
      ],
      invalid_entries: ["hello", "1->2", "AB->C", "A-B", "A->", "A->A"],
      duplicate_edges: []
    }
  },
  {
    name: "Test 3: Duplicates",
    input: {
      data: ["A->B", "A->B", "B->C", "A->B"]
    },
    expectedOutput: {
      hierarchies: [
        {
          root: "A",
          tree: { A: { B: { C: {} } } },
          depth: 3
        }
      ],
      invalid_entries: [],
      duplicate_edges: ["A->B"]
    }
  },
  {
    name: "Test 4: Cycle Detection",
    input: {
      data: ["A->B", "B->C", "C->A"]
    },
    expectedOutput: {
      hierarchies: [
        {
          root: "A",
          tree: {},
          has_cycle: true
        }
      ],
      summary: {
        total_trees: 1,
        total_cycles: 1,
        largest_tree_root: null
      }
    }
  },
  {
    name: "Test 5: Multiple Trees",
    input: {
      data: ["A->B", "C->D", "E->F", "F->G"]
    },
    expectedOutput: {
      hierarchies: [
        { root: "A", tree: { A: { B: {} } }, depth: 2 },
        { root: "C", tree: { C: { D: {} } }, depth: 2 },
        { root: "E", tree: { E: { F: { G: {} } } }, depth: 3 }
      ],
      summary: {
        total_trees: 3,
        total_cycles: 0,
        largest_tree_root: "E"
      }
    }
  },
  {
    name: "Test 6: Multi-parent (keep first)",
    input: {
      data: ["A->C", "B->C", "C->D"]
    },
    expectedOutput: {
      hierarchies: [
        { root: "A", tree: { A: { C: { D: {} } } }, depth: 3 },
        { root: "B", tree: { B: {} }, depth: 1 }
      ]
    }
  },
  {
    name: "Test 7: Spaces",
    input: {
      data: [" A->B ", "  C->D  "]
    },
    expectedOutput: {
      hierarchies: [
        { root: "A", tree: { A: { B: {} } }, depth: 2 },
        { root: "C", tree: { C: { D: {} } }, depth: 2 }
      ]
    }
  },
  {
    name: "Test 8: Empty and Complex",
    input: {
      data: ["", "A->B", "B->C", "D->E", "hello", "F->F"]
    },
    expectedOutput: {
      invalid_entries: ["", "hello", "F->F"],
      hierarchies: [
        { root: "A", tree: { A: { B: { C: {} } } }, depth: 3 },
        { root: "D", tree: { D: { E: {} } }, depth: 2 }
      ]
    }
  }
];

export default testCases;