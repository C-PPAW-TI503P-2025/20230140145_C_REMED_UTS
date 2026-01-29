// Test new endpoint
const testNew = async () => {
    const API_URL = 'http://localhost:3000';

    console.log('=== Testing New Endpoints ===\n');

    const tests = [
        '/api/borrow',
        '/api/borrow/adminall',
        '/api/borrow/history'
    ];

    for (const path of tests) {
        try {
            console.log(`Testing: GET ${path}`);
            const response = await fetch(`${API_URL}${path}`, {
                headers: { 'x-user-role': 'admin' }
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

testNew();
