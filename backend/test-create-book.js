// Test create book
const testCreateBook = async () => {
    const API_URL = 'http://localhost:3000';

    console.log('=== Testing Create Book ===\n');

    try {
        const response = await fetch(`${API_URL}/api/books`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-user-role': 'admin'
            },
            body: JSON.stringify({
                title: 'Test Book',
                author: 'Test Author',
                stock: 10
            })
        });

        console.log('Status:', response.status);
        const data = await response.json();
        console.log('Response:', JSON.stringify(data, null, 2));

        if (response.ok) {
            console.log('\n✓ CREATE SUCCESS!');
        } else {
            console.log('\n✗ CREATE FAILED:', data.message);
        }
    } catch (error) {
        console.error('✗ Error:', error.message);
    }
};

testCreateBook();
