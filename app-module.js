const express = require('express');

const app = express();

// application level settings
app.set('view engine', ejs);

//routing
app.get('/', (req, res) => {
    res.send("Hello world");
})

app.post('/api/data', (req, res) => {
    res.json({
        message : 'Data recieved',
        data : req.body
    })
})

app.use((err, req, res, next) => {
    console.log(err.stack)
    req.status(500).send('Something went wrong')
})                                         