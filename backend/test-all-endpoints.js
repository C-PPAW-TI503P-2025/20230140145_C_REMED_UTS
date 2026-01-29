// Test all endpoints
const testEndpoints = async () => {
    const API_URL = 'http://localhost:3000';

    console.log('=== Testing All Endpoints ===\n');

    const tests = [
        { url: `${API_URL}/api/borrow/test`, method: 'GET', headers: {} },
        { url: `${API_URL}/api/borrow/admin/all`, method: 'GET', headers: {} },
        { url: `${API_URL}/api/books`, method: 'GET', headers: {} },
    ];

    for (const test of tests) {
        try {
            console.log(`Testing: ${test.method} ${test.url}`);
            const response = await fetch(test.url, {
                method: test.method,
                headers: test.headers
            });
            const data = await response.json();
            console.log(`Status: ${response.status}`);
            console.log(`Response:`, JSON.stringify(data, null, 2));
            console.log('---\n');
        } catch (error) {
            console.error(`Error:`, error.message);
            console.log('---\n');
        }
    }
};

testEndpoints();
