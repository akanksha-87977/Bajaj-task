import axios from 'axios';

// Use relative path when VITE_API_URL is not set (works with Vite proxy in dev)
// In production, set VITE_API_URL to your deployed backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Submit node data to backend
 */
export async function processNodeData(dataArray) {
  try {
    const response = await axios.post(`${API_BASE_URL}/bfhl`, {
      data: dataArray
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000 // 10 second timeout
    });
    
    return {
      success: true,
      data: response.data
    };
  } catch (error) {
    console.error('API Error:', error);
    
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Network error'
    };
  }
}
