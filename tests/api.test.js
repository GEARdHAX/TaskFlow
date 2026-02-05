const API_URL = 'http://localhost:5000/api';

const testResults = {
    passed: 0,
    failed: 0,
    tests: []
};

async function apiCall(endpoint, method = 'GET', body = null) {
    const options = {
        method,
        headers: { 'Content-Type': 'application/json' }
    };
    if (body) options.body = JSON.stringify(body);
    
    const response = await fetch(`${API_URL}${endpoint}`, options);
    return response.json();
}

async function runTest(name, testFn) {
    try {
        await testFn();
        testResults.passed++;
        testResults.tests.push({ name, status: 'PASSED', error: null });
        console.log(`✅ PASSED: ${name}`);
    } catch (error) {
        testResults.failed++;
        testResults.tests.push({ name, status: 'FAILED', error: error.message });
        console.log(`❌ FAILED: ${name}`);
        console.log(`   Error: ${error.message}`);
    }
}

function assert(condition, message) {
    if (!condition) throw new Error(message);
}

let createdTaskId = null;

async function testHealthCheck() {
    const result = await apiCall('/health');
    assert(result.status === 'OK', 'Health check should return OK status');
}

async function testCreateTask() {
    const taskData = {
        title: 'Test Task',
        description: 'This is a test task created by automated tests',
        status: 'pending'
    };
    
    const result = await apiCall('/tasks', 'POST', taskData);
    
    assert(result.success === true, 'Create should return success: true');
    assert(result.data.title === taskData.title, 'Title should match');
    assert(result.data.status === taskData.status, 'Status should match');
    assert(result.data._id, 'Should have an _id');
    
    createdTaskId = result.data._id;
}

async function testGetAllTasks() {
    const result = await apiCall('/tasks');
    
    assert(result.success === true, 'Should return success: true');
    assert(Array.isArray(result.data), 'Data should be an array');
    assert(result.count >= 0, 'Should have a count property');
}

async function testGetSingleTask() {
    if (!createdTaskId) throw new Error('No task ID from create test');
    
    const result = await apiCall(`/tasks/${createdTaskId}`);
    
    assert(result.success === true, 'Should return success: true');
    assert(result.data._id === createdTaskId, 'Should return correct task');
}

async function testUpdateTask() {
    if (!createdTaskId) throw new Error('No task ID from create test');
    
    const updateData = {
        title: 'Updated Test Task',
        status: 'in-progress'
    };
    
    const result = await apiCall(`/tasks/${createdTaskId}`, 'PUT', updateData);
    
    assert(result.success === true, 'Should return success: true');
    assert(result.data.title === updateData.title, 'Title should be updated');
    assert(result.data.status === updateData.status, 'Status should be updated');
}

async function testFilterTasksByStatus() {
    const result = await apiCall('/tasks?status=in-progress');
    
    assert(result.success === true, 'Should return success: true');
    assert(Array.isArray(result.data), 'Data should be an array');
    
    result.data.forEach(task => {
        assert(task.status === 'in-progress', 'All tasks should have in-progress status');
    });
}

async function testDeleteTask() {
    if (!createdTaskId) throw new Error('No task ID from create test');
    
    const result = await apiCall(`/tasks/${createdTaskId}`, 'DELETE');
    
    assert(result.success === true, 'Should return success: true');
    
    const getResult = await apiCall(`/tasks/${createdTaskId}`);
    assert(getResult.success === false, 'Deleted task should not be found');
}

async function testCreateTaskValidation() {
    const result = await apiCall('/tasks', 'POST', { description: 'No title' });
    
    assert(result.success === false, 'Should fail without title');
}

async function testInvalidTaskId() {
    const result = await apiCall('/tasks/invalid-id-123');
    
    assert(result.success === false, 'Should fail with invalid ID');
}

async function runAllTests() {
    console.log('\n========================================');
    console.log('🧪 TaskFlow API Test Suite');
    console.log('========================================\n');
    
    await runTest('Health Check', testHealthCheck);
    await runTest('Create Task', testCreateTask);
    await runTest('Get All Tasks', testGetAllTasks);
    await runTest('Get Single Task', testGetSingleTask);
    await runTest('Update Task', testUpdateTask);
    await runTest('Filter Tasks by Status', testFilterTasksByStatus);
    await runTest('Delete Task', testDeleteTask);
    await runTest('Create Task Validation', testCreateTaskValidation);
    await runTest('Invalid Task ID', testInvalidTaskId);
    
    console.log('\n========================================');
    console.log('📊 Test Results Summary');
    console.log('========================================');
    console.log(`Total:  ${testResults.passed + testResults.failed}`);
    console.log(`Passed: ${testResults.passed} ✅`);
    console.log(`Failed: ${testResults.failed} ❌`);
    console.log('========================================\n');
    
    return testResults;
}

if (typeof window === 'undefined') {
    runAllTests()
        .then(results => {
            process.exit(results.failed > 0 ? 1 : 0);
        })
        .catch(err => {
            console.error('Test suite error:', err);
            process.exit(1);
        });
}

if (typeof module !== 'undefined') {
    module.exports = { runAllTests };
}
