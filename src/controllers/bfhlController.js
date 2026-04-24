import express from 'express';
import { generateUserId } from '../utils/helpers.js';
import { validateEdges } from '../services/validationService.js';
import { buildTrees } from '../services/treeService.js';

const router = express.Router();

// GET endpoint (optional - for testing)
router.get('/', (req, res) => {
  res.status(200).json({
    operation_code: 1,
    message: 'GET request successful'
  });
});

// POST endpoint - main logic
router.post('/', (req, res) => {
  try {
    const startTime = Date.now();
    
    // Extract data from request
    const { data } = req.body;
    
    // Validate input
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: 'Invalid input: "data" must be an array'
      });
    }
    
    // Get user info from environment
    const fullname = process.env.USER_FULLNAME || 'john_doe';
    const email = process.env.USER_EMAIL || 'john.doe@college.edu';
    const rollNumber = process.env.COLLEGE_ROLL || '21BCE1234';
    
    // Step 1: Validate edges
    const { validEdges, invalidEntries, duplicateEdges } = validateEdges(data);
    
    // Step 2: Build trees
    const { hierarchies, summary } = buildTrees(validEdges);
    
    // Build response
    const response = {
      is_success: true,
      user_id: generateUserId(fullname),
      email_id: email,
      college_roll_number: rollNumber,
      hierarchies,
      invalid_entries: invalidEntries,
      duplicate_edges: duplicateEdges,
      summary
    };
    
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    console.log(`✅ Request processed in ${responseTime}ms`);
    
    res.status(200).json(response);
    
  } catch (error) {
    console.error('❌ Error processing request:', error);
    res.status(500).json({
      is_success: false,
      message: 'Error processing request',
      error: error.message
    });
  }
});

export default router;