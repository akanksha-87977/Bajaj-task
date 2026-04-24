import { isValidEdgeFormat } from '../utils/helpers.js';

/**
 * Validate and categorize input edges
 */
export function validateEdges(dataArray) {
  const validEdges = [];
  const invalidEntries = [];
  const seenEdges = new Set();
  const duplicateEdges = [];
  
  for (const item of dataArray) {
    // Trim the input
    const trimmedItem = typeof item === 'string' ? item.trim() : item;
    
    // Check if valid format
    if (!isValidEdgeFormat(trimmedItem)) {
      invalidEntries.push(item); // Store original input
      continue;
    }
    
    // Check for duplicates
    if (seenEdges.has(trimmedItem)) {
      // Only add to duplicates if not already there
      if (!duplicateEdges.includes(trimmedItem)) {
        duplicateEdges.push(trimmedItem);
      }
      continue;
    }
    
    seenEdges.add(trimmedItem);
    validEdges.push(trimmedItem);
  }
  
  return {
    validEdges,
    invalidEntries,
    duplicateEdges
  };
}