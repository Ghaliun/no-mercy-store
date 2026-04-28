import mysql from 'mysql2/promise';

const config = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
};

async function setup() {
  const connection = await mysql.createConnection(config);

  try {
    console.log('🔧 جاري إصلاح قاعدة البيانات...');

    // Drop old table
    await connection.execute('DROP TABLE IF EXISTS `activations`');
    console.log('✅ تم حذف الجدول القديم');

    // Create new table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS \`activations\` (
        \`id\` int AUTO_INCREMENT NOT NULL,
        \`discordUsername\` varchar(255) NOT NULL,
        \`discordId\` varchar(64) NOT NULL,
        \`type\` enum('free','premium') NOT NULL,
        \`status\` enum('pending','completed','failed') NOT NULL DEFAULT 'pending',
        \`stripePaymentId\` varchar(255),
        \`ticketId\` varchar(255),
        \`createdAt\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        \`updatedAt\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        CONSTRAINT \`activations_id\` PRIMARY KEY(\`id\`)
      )
    `);
    console.log('✅ تم إنشاء جدول activations الجديد');

    // Update user role to owner
    await connection.execute(
      'UPDATE `users` SET `role` = ? WHERE `openId` = ?',
      ['admin', 'Ghaliun']
    );
    console.log('✅ تم جعل Ghaliun مسؤول (admin)');

    console.log('\n✨ تم إصلاح كل شيء بنجاح!');
    console.log('🚀 يمكنك الآن استخدام المتجر بدون مشاكل!');

  } catch (error) {
    console.error('❌ خطأ:', error.message);
  } finally {
    await connection.end();
  }
}

setup();
