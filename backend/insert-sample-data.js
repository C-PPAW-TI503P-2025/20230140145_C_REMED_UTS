/**
 * Insert Sample Data
 * Menambahkan data buku dan transaksi peminjaman untuk testing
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

async function insertSampleData() {
    console.log('=== Inserting Sample Data ===\n');

    const books = [
        {
            title: 'Pemrograman Web dengan Node.js',
            author: 'John Doe',
            stock: 10
        },
        {
            title: 'Basis Data MySQL untuk Pemula',
            author: 'Jane Smith',
            stock: 8
        },
        {
            title: 'Express.js Framework Guide',
            author: 'Bob Johnson',
            stock: 5
        },
        {
            title: 'RESTful API Design Patterns',
            author: 'Alice Brown',
            stock: 12
        },
        {
            title: 'JavaScript Modern Development',
            author: 'Charlie Wilson',
            stock: 7
        }
    ];

    const bookIds = [];

    // Insert books
    console.log('📚 Inserting books...\n');
    for (const book of books) {
        try {
            const result = await makeRequest('POST', '/api/books',
                { 'x-user-role': 'admin' },
                book
            );

            if (result.data.success) {
                bookIds.push(result.data.data.id);
                console.log(`✓ Created: "${book.title}" (ID: ${result.data.data.id})`);
            } else {
                console.log(`✗ Failed: "${book.title}" - ${result.data.message}`);
            }
        } catch (error) {
            console.log(`✗ Error: ${error.message}`);
        }
    }

    console.log(`\n✓ Total books created: ${bookIds.length}\n`);

    // Insert borrow transactions
    console.log('📍 Inserting borrow transactions...\n');

    const locations = [
        { name: 'Yogyakarta', lat: -7.7956, lng: 110.3695 },
        { name: 'Jakarta', lat: -6.2088, lng: 106.8456 },
        { name: 'Surabaya', lat: -7.2575, lng: 112.7521 },
        { name: 'Bandung', lat: -6.9175, lng: 107.6191 },
        { name: 'Semarang', lat: -6.9667, lng: 110.4167 }
    ];

    for (let i = 0; i < Math.min(3, bookIds.length); i++) {
        const location = locations[i];
        try {
            const result = await makeRequest('POST', '/api/borrow',
                { 'x-user-role': 'user', 'x-user-id': String(i + 1) },
                {
                    bookId: bookIds[i],
                    latitude: location.lat,
                    longitude: location.lng
                }
            );

            if (result.data.success) {
                console.log(`✓ User ${i + 1} borrowed book ${bookIds[i]} from ${location.name}`);
                console.log(`  Remaining stock: ${result.data.data.remainingStock}`);
            } else {
                console.log(`✗ Failed to borrow: ${result.data.message}`);
            }
        } catch (error) {
            console.log(`✗ Error: ${error.message}`);
        }
    }

    console.log('\n=== Sample Data Inserted Successfully! ===\n');

    // Show summary
    const booksResult = await makeRequest('GET', '/api/books');
    console.log(`📊 Summary:`);
    console.log(`   Total books in database: ${booksResult.data.data.length}`);
    console.log(`   Books with reduced stock: ${booksResult.data.data.filter(b => b.stock < 10).length}`);

    console.log('\n✓ You can now test the API!');
    console.log('  - Open: http://localhost:3000');
    console.log('  - Or use: test-interface.html');
    console.log('  - Or use Postman/Thunder Client');
}

insertSampleData();
