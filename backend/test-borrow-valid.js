// Test borrow with existing book
const testBorrowWithValidBook = async () => {
    const API_URL = 'http://localhost:3000';

    console.log('=== Testing Borrow with Valid Book ===\n');

    // First, get available books
    const booksResponse = await fetch(`${API_URL}/api/books`);
    const booksData = await booksResponse.json();

    if (booksData.success && booksData.data.length > 0) {
        const availableBook = booksData.data.find(b => b.stock > 0);

        if (availableBook) {
            console.log(`Found available book: "${availableBook.title}" (ID: ${availableBook.id}, Stock: ${availableBook.stock})\n`);

            // Try to borrow it
            const borrowResponse = await fetch(`${API_URL}/api/borrow`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-user-role': 'user',
                    'x-user-id': '10'
                },
                body: JSON.stringify({
                    bookId: availableBook.id,
                    latitude: -7.7956,
                    longitude: 110.3695
                })
            });

            console.log('Borrow Status:', borrowResponse.status);
            const borrowData = await borrowResponse.json();
            console.log('Borrow Response:', JSON.stringify(borrowData, null, 2));

            if (borrowResponse.ok) {
                console.log('\n✓ BORROW SUCCESS!');
            } else {
                console.log('\n✗ BORROW FAILED:', borrowData.message);
            }
        } else {
            console.log('✗ No books with stock available');
        }
    }
};

testBorrowWithValidBook();
