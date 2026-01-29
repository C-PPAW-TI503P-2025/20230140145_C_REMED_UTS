// Test borrow endpoint
const testBorrow = async () => {
    const API_URL = 'http://localhost:3000';

    console.log('=== Testing Borrow Endpoint ===\n');

    try {
        const response = await fetch(`${API_URL}/api/borrow`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-user-role': 'user',
                'x-user-id': '5'
            },
            body: JSON.stringify({
                bookId: 1,
                latitude: -7.7956,
                longitude: 110.3695
            })
        });

        console.log('Status:', response.status);
        const data = await response.json();
        console.log('Response:', JSON.stringify(data, null, 2));

        if (response.ok) {
            console.log('\n✓ Borrow SUCCESS!');
        } else {
            console.log('\n✗ Borrow FAILED:', data.message);
        }
    } catch (error) {
        console.error('✗ Error:', error.message);
    }
};

testBorrow();
