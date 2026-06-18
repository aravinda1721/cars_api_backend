const express = require('express');
const server = express();
const connectDatabase = require('./config/db');
const carsRouter = require('./router/carsRouter');
const authRouter = require('./router/authRouter');

server.use(express.json());

connectDatabase();

server.use('/api/v4/cars', carsRouter);
server.use('/auth', authRouter);

server.get('/', (request, response) => {
    response.send('server is working ');
});

server.listen(3002, () => {
    console.log('server .started');
});