const express = require('express');
const app = express();
const port = 3001;

app.use(express.json());

const dealsRouter = require('./routes/deals');
const adminRouter = require('./routes/admin');

app.use('/api/deals', dealsRouter);
app.use('/api/admin', adminRouter);

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
