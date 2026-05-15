const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Task 7 Backend Running Successfully');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
