// Test Borrow History Endpoint
const testBorrowHistory = async () => {
    const API_URL = 'http://localhost:3000';

    console.log('=== Testing Borrow History Endpoint ===\n');

    try {
        // Test 1: Get all borrow logs (Admin)
        console.log('1. Testing GET /api/borrow/admin/all');
        const response = await fetch(`${API_URL}/api/borrow/admin/all`, {
            method: 'GET',
            headers: {
                'x-user-role': 'admin'
            }
        });

        console.log('Status:', response.status);
        const data = await response.json();
        console.log('Response:', JSON.stringify(data, null, 2));

        if (data.success && data.data) {
            console.log(`\n✓ Found ${data.data.length} borrow logs`);
            if (data.data.length > 0) {
                console.log('\nSample log:');
                console.log(JSON.stringify(data.data[0], null, 2));
            }
        } else {
            console.log('\n✗ No data or error:', data.message);
        }

    } catch (error) {
        console.error('✗ Error:', error.message);
    }
};

testBorrowHistory();
