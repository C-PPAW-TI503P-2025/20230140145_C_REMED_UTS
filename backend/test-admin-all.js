// Test admin-all endpoint
const testAdminAll = async () => {
    const API_URL = 'http://localhost:3000';

    console.log('=== Testing Admin-All Endpoint ===\n');

    try {
        const response = await fetch(`${API_URL}/api/borrow/admin-all`, {
            headers: { 'x-user-role': 'admin' }
        });

        console.log('Status:', response.status);
        const data = await response.json();
        console.log('Response:', JSON.stringify(data, null, 2));

        if (data.success) {
            console.log(`\n✓ SUCCESS! Found ${data.data ? data.data.length : 0} borrow logs`);
        } else {
            console.log('\n✗ FAILED:', data.message);
        }
    } catch (error) {
        console.error('✗ Error:', error.message);
    }
};

testAdminAll();
