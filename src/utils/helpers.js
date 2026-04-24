/**
 * Generate user_id in format: fullname_ddmmyyyy
 */
export function generateUserId(fullname) {
  const date = new Date();
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  
  return `${fullname}_${day}${month}${year}`;
}

/**
 * Validate edge format: X->Y (single uppercase letters)
 */
export function isValidEdgeFormat(edge) {
  if (!edge || typeof edge !== 'string') return false;
  
  const trimmed = edge.trim();
  
  // Must match pattern: single uppercase letter -> single uppercase letter
  const pattern = /^[A-Z]->[A-Z]$/;
  
  if (!pattern.test(trimmed)) return false;
  
  // Check for self-loop (A->A)
  const [source, target] = trimmed.split('->');
  if (source === target) return false;
  
  return true;
}

/**
 * Extract source and target from valid edge
 */
export function parseEdge(edge) {
  const trimmed = edge.trim();
  const [source, target] = trimmed.split('->');
  return { source, target };
}

/**
 * Find lexicographically smallest node
 */
export function findSmallestNode(nodes) {
  return nodes.sort()[0];
}