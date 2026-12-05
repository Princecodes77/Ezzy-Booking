import express from 'express';
import cors from 'cors';
import { configDotenv } from 'dotenv';
import http from 'http';
import {connectDB} from './config/db.js';

configDotenv();

const PORT = process.env.PORT || 5000; // env not written now
const app = express()
    

//middlewaress...
app.use(cors());
app.use(express.json());


//databese connection...

connectDB();

//routes...

app.get('/', (req, res) => {
        res.send('Hellow express conection is working!')
})


const server = http.createServer(app);  

server.on('error', (error) => {
    if( error.code === 'EADDRINUSE' ) {
        console.error(`Port ${PORT} is already in use. Please use a different port.`);
        process.exit(1);
    }

    throw error;
})

server.listen(PORT, () => {
    console.log(`Example app listening on http://localhost:${PORT}`)
})