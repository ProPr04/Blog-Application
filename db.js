import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "Blogapp",
    password: "Pran0407@P",
    port: 5432,
});

export default pool;