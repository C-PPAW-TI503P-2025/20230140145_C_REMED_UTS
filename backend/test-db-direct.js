// Direct test to database
const { BorrowLog, Book } = require('./models');

const testDirectDB = async () => {
    try {
        console.log('=== Testing Direct Database Access ===\n');

        // Get all borrow logs
        const logs = await BorrowLog.findAll({
            include: [{
                model: Book,
                attributes: ['id', 'title', 'author']
            }],
            order: [['borrowDate', 'DESC']]
        });

        console.log(`Found ${logs.length} borrow logs in database\n`);

        if (logs.length > 0) {
            logs.forEach((log, index) => {
                console.log(`${index + 1}. Borrow Log ID: ${log.id}`);
                console.log(`   User ID: ${log.userId}`);
                console.log(`   Book ID: ${log.bookId}`);
                console.log(`   Book Title: ${log.Book ? log.Book.title : 'N/A'}`);
                console.log(`   Date: ${log.borrowDate}`);
                console.log(`   Location: ${log.latitude}, ${log.longitude}`);
                console.log('');
            });
        } else {
            console.log('No borrow logs found. Try borrowing a book first!');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

testDirectDB();
