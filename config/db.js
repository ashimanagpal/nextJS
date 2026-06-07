import mysql2 from 'mysql2/promise';

export const db = mysql2.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Ashima.mohit98',
  database: 'learnNext',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

console.log('Database connection pool created');

try{
    const connection =await db.getConnection();
    console.log("Database connection successful");
    connection.release();
}catch(error){
    console.error('Error connecting to database:', error);
    process.exits(1);
}