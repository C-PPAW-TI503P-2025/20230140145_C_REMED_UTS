// Quick test to check if sequelize is exported
const { sequelize } = require('./config/database');

console.log('Sequelize:', sequelize);
console.log('Type:', typeof sequelize);
console.log('Has transaction?', typeof sequelize?.transaction);

if (sequelize && typeof sequelize.transaction === 'function') {
    console.log('✓ Sequelize is properly exported!');
} else {
    console.log('✗ Sequelize is NOT properly exported!');
}
