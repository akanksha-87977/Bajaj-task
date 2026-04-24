import { parseEdge, findSmallestNode } from '../utils/helpers.js';
import { detectCycle, calculateDepth } from './cycleDetectionService.js';

/**
 * Build tree structure from valid edges
 */
export function buildTrees(validEdges) {
  if (validEdges.length === 0) {
    return {
      hierarchies: [],
      summary: {
        total_trees: 0,
        total_cycles: 0,
        largest_tree_root: null
      }
    };
  }
  
  // Build adjacency list and track parents
  const adjacencyList = {};
  const childParentMap = {}; // Track first parent of each child
  const allNodes = new Set();
  
  for (const edge of validEdges) {
    const { source, target } = parseEdge(edge);
    
    allNodes.add(source);
    allNodes.add(target);
    
    // Initialize adjacency list
    if (!adjacencyList[source]) {
      adjacencyList[source] = [];
    }
    if (!adjacencyList[target]) {
      adjacencyList[target] = [];
    }
    
    // Multi-parent handling: keep only first parent
    if (childParentMap[target]) {
      // Child already has a parent, skip this edge
      continue;
    }
    
    childParentMap[target] = source;
    adjacencyList[source].push(target);
  }
  
  // Find roots (nodes that are never children)
  const childNodes = new Set(Object.keys(childParentMap));
  const roots = [...allNodes].filter(node => !childNodes.has(node));
  
  // Group nodes by their root (connected component)
  const visited = new Set();
  const trees = [];
  let totalCycles = 0;
  
  function buildTreeForRoot(root) {
    const nodesInTree = new Set();
    const treeAdjacencyList = {};
    
    function collectNodes(node) {
      if (nodesInTree.has(node)) return;
      nodesInTree.add(node);
      
      const children = adjacencyList[node] || [];
      treeAdjacencyList[node] = children;
      
      for (const child of children) {
        collectNodes(child);
      }
    }
    
    collectNodes(root);
    
    // Check for cycle
    const hasCycle = detectCycle(treeAdjacencyList, [...nodesInTree]);
    
    if (hasCycle) {
      totalCycles++;
      return {
        root,
        tree: {},
        has_cycle: true
      };
    }
    
    // Build nested tree structure
    function buildNestedTree(node) {
      const children = treeAdjacencyList[node] || [];
      const result = {};
      
      for (const child of children) {
        result[child] = buildNestedTree(child);
      }
      
      return result;
    }
    
    const tree = buildNestedTree(root);
    const depth = calculateDepth(treeAdjacencyList, root);
    
    return {
      root,
      tree: { [root]: tree },
      depth
    };
  }
  
  // Process each root
  if (roots.length > 0) {
    for (const root of roots) {
      if (!visited.has(root)) {
        const treeObj = buildTreeForRoot(root);
        trees.push(treeObj);
        
        // Mark all nodes in this tree as visited
        function markVisited(node) {
          visited.add(node);
          const children = adjacencyList[node] || [];
          children.forEach(markVisited);
        }
        markVisited(root);
      }
    }
  }
  
  // Handle remaining nodes (cycles without clear root)
  const unvisitedNodes = [...allNodes].filter(node => !visited.has(node));
  
  if (unvisitedNodes.length > 0) {
    // Group unvisited nodes into connected components
    const components = [];
    const componentVisited = new Set();
    
    for (const node of unvisitedNodes) {
      if (!componentVisited.has(node)) {
        const component = new Set();
        
        function dfs(n) {
          if (componentVisited.has(n)) return;
          componentVisited.add(n);
          component.add(n);
          
          const children = adjacencyList[n] || [];
          children.forEach(dfs);
          
          // Also follow reverse edges
          const parent = childParentMap[n];
          if (parent && unvisitedNodes.includes(parent)) {
            dfs(parent);
          }
        }
        
        dfs(node);
        components.push([...component]);
      }
    }
    
    // For each component, use lexicographically smallest as root
    for (const component of components) {
      const root = findSmallestNode(component);
      const componentAdjacencyList = {};
      
      component.forEach(node => {
        componentAdjacencyList[node] = adjacencyList[node] || [];
      });
      
      const hasCycle = detectCycle(componentAdjacencyList, component);
      
      if (hasCycle) {
        totalCycles++;
        trees.push({
          root,
          tree: {},
          has_cycle: true
        });
      } else {
        function buildNestedTree(node, visited = new Set()) {
          if (visited.has(node)) return {};
          visited.add(node);
          
          const children = componentAdjacencyList[node] || [];
          const result = {};
          
          for (const child of children) {
            result[child] = buildNestedTree(child, visited);
          }
          
          return result;
        }
        
        const tree = buildNestedTree(root);
        const depth = calculateDepth(componentAdjacencyList, root);
        
        trees.push({
          root,
          tree: { [root]: tree },
          depth
        });
      }
    }
  }
  
  // Calculate summary
  const treesWithoutCycles = trees.filter(t => !t.has_cycle);
  let largestTreeRoot = null;
  
  if (treesWithoutCycles.length > 0) {
    // Find largest tree (by depth)
    let maxDepth = 0;
    let candidates = [];
    
    for (const tree of treesWithoutCycles) {
      if (tree.depth > maxDepth) {
        maxDepth = tree.depth;
        candidates = [tree.root];
      } else if (tree.depth === maxDepth) {
        candidates.push(tree.root);
      }
    }
    
    // If tie, use lexicographically smallest
    largestTreeRoot = findSmallestNode(candidates);
  }
  
  return {
    hierarchies: trees,
    summary: {
      total_trees: trees.length,
      total_cycles: totalCycles,
      largest_tree_root: largestTreeRoot
    }
  };
}