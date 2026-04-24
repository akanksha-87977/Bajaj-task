/**
 * Detect cycle using DFS with color-based approach
 * WHITE (0) = unvisited, GRAY (1) = in progress, BLACK (2) = completed
 */
export function detectCycle(adjacencyList, nodes) {
  const color = {};
  
  // Initialize all nodes as WHITE
  nodes.forEach(node => {
    color[node] = 0; // WHITE
  });
  
  function dfsVisit(node, path = []) {
    color[node] = 1; // GRAY - visiting
    path.push(node);
    
    const neighbors = adjacencyList[node] || [];
    
    for (const neighbor of neighbors) {
      if (color[neighbor] === 1) {
        // Back edge found - cycle detected
        return true;
      }
      
      if (color[neighbor] === 0) {
        if (dfsVisit(neighbor, path)) {
          return true;
        }
      }
    }
    
    color[node] = 2; // BLACK - completed
    return false;
  }
  
  // Check each component
  for (const node of nodes) {
    if (color[node] === 0) {
      if (dfsVisit(node)) {
        return true;
      }
    }
  }
  
  return false;
}

/**
 * Calculate depth (longest path) from a root node
 */
export function calculateDepth(adjacencyList, root, visited = new Set()) {
  if (visited.has(root)) {
    return 0; // Cycle prevention
  }
  
  visited.add(root);
  const children = adjacencyList[root] || [];
  
  if (children.length === 0) {
    return 1; // Leaf node
  }
  
  let maxDepth = 0;
  for (const child of children) {
    const childDepth = calculateDepth(adjacencyList, child, new Set(visited));
    maxDepth = Math.max(maxDepth, childDepth);
  }
  
  return maxDepth + 1;
}