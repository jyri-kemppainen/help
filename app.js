import express from 'express';
const app = express()

import indexRoute from './routes/index.js';
import loginRoute from './routes/login.js';
// import notFoundRoute from './routes/notfound.js';

app.use('/', indexRoute)
app.use('/login', loginRoute)

app.listen(3000,() => {
    console.log('Listening on port 3000 ...')
})

/* import { createServer } from 'http';
import { readFileSync } from 'fs';

const homePage = readFileSync('index.html')
const loginPage = readFileSync('login.html')
const notFoundPage = readFileSync('notfound.html')

let server = createServer((req, res) => {
    console.log(req.url);
    if(req.url == '/')
        res.end(homePage);
    else if (req.url == '/login')
        res.end(loginPage)
    else {
        res.writeHead(404);
        res.end(notFoundPage);
    }
})

server.listen(3000);
*/