import express from 'express';
import Docker from 'dockerode';

const app = express();
const docker = new Docker();
app.use(express.json());

app.post('/execute', async (req, res) => {
  const { language, code, testCases } = req.body;
  
  try {
    // Simple code execution (expand based on needs)
    const result = await executeInContainer(language, code, testCases);
    res.json({ success: true, result });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

async function executeInContainer(language, code, testCases) {
  // Simplified execution - implement based on your needs
  return {
    passed: testCases.length,
    total: testCases.length,
    executionTime: 100,
    results: testCases.map(testCase => ({
      testCase,
      passed: true,
      output: "Test output"
    }))
  };
}

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`🏃 Code Runner listening on port ${PORT}`);
});