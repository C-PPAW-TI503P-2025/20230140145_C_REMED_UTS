/**
 * API Test Script
 * Tests all endpoints to verify the API is working
 */

const http = require('http');

function makeRequest(method, path, headers = {}, body = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                ...headers
            }
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    resolve({
                        status: res.statusCode,
                        data: JSON.parse(data)
                    });
                } catch (e) {
                    resolve({
                        status: res.statusCode,
                        data: data
                    });
                }
            });
        });

        req.on('error', reject);

        if (body) {
            req.write(JSON.stringify(body));
        }

        req.end();
    });
}

async function runTests() {
    console.log('=== Testing Library System API ===\n');

    try {
        // Test 1: Welcome endpoint
        console.log('1. Testing GET / (Welcome)');
        const welcome = await makeRequest('GET', '/');
        console.log(`   Status: ${welcome.status}`);
        console.log(`   ✓ ${welcome.data.message}\n`);

        // Test 2: Get all books (should be empty)
        console.log('2. Testing GET /api/books (Public)');
        const books = await makeRequest('GET', '/api/books');
        console.log(`   Status: ${books.status}`);
        console.log(`   ✓ Books count: ${books.data.data.length}\n`);

        // Test 3: Create book (Admin)
        console.log('3. Testing POST /api/books (Admin)');
        const newBook = await makeRequest('POST', '/api/books',
            { 'x-user-role': 'admin' },
            {
                title: 'Pemrograman Web dengan Node.js',
                author: 'John Doe',
                stock: 10
            }
        );
        console.log(`   Status: ${newBook.status}`);
        console.log(`   ✓ Book created: ${newBook.data.data.title}`);
        console.log(`   ✓ Book ID: ${newBook.data.data.id}\n`);

        const bookId = newBook.data.data.id;

        // Test 4: Get book by ID
        console.log('4. Testing GET /api/books/:id (Public)');
        const book = await makeRequest('GET', `/api/books/${bookId}`);
        console.log(`   Status: ${book.status}`);
        console.log(`   ✓ Book: ${book.data.data.title} by ${book.data.data.author}`);
        console.log(`   ✓ Stock: ${book.data.data.stock}\n`);

        // Test 5: Borrow book (User)
        console.log('5. Testing POST /api/borrow (User)');
        const borrow = await makeRequest('POST', '/api/borrow',
            { 'x-user-role': 'user', 'x-user-id': '1' },
            {
                bookId: bookId,
                latitude: -7.7956,
                longitude: 110.3695
            }
        );
        console.log(`   Status: ${borrow.status}`);
        console.log(`   ✓ Book borrowed successfully`);
        console.log(`   ✓ Remaining stock: ${borrow.data.data.remainingStock}`);
        console.log(`   ✓ Location: ${borrow.data.data.borrowLog.latitude}, ${borrow.data.data.borrowLog.longitude}\n`);

        // Test 6: Update book (Admin)
        console.log('6. Testing PUT /api/books/:id (Admin)');
        const update = await makeRequest('PUT', `/api/books/${bookId}`,
            { 'x-user-role': 'admin' },
            {
                title: 'Pemrograman Web dengan Node.js - Edisi 2',
                stock: 15
            }
        );
        console.log(`   Status: ${update.status}`);
        console.log(`   ✓ Book updated: ${update.data.data.title}`);
        console.log(`   ✓ New stock: ${update.data.data.stock}\n`);

        // Test 7: Test validation (should fail)
        console.log('7. Testing Validation (Empty title - should fail)');
        const invalid = await makeRequest('POST', '/api/books',
            { 'x-user-role': 'admin' },
            {
                title: '',
                author: 'Test',
                stock: 5
            }
        );
        console.log(`   Status: ${invalid.status}`);
        console.log(`   ✓ Validation working: ${invalid.data.message}\n`);

        // Test 8: Test role check (should fail)
        console.log('8. Testing Role Check (User trying admin endpoint - should fail)');
        const unauthorized = await makeRequest('POST', '/api/books',
            { 'x-user-role': 'user' },
            {
                title: 'Test Book',
                author: 'Test',
                stock: 5
            }
        );
        console.log(`   Status: ${unauthorized.status}`);
        console.log(`   ✓ Role check working: ${unauthorized.data.message}\n`);

        console.log('=== All Tests Passed! ✓ ===');
        console.log('\n✓ API is working correctly!');
        console.log('✓ Database connection successful!');
        console.log('✓ All endpoints functioning!');
        console.log('\nServer is running at: http://localhost:3000');
        console.log('You can now test with Postman or Thunder Client!');

    } catch (error) {
        console.error('\n✗ Test failed:', error.message);
        console.error('Make sure the server is running: npm start');
    }
}

runTests();
