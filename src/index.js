import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send("docker test");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`listening on http://localhost${port}`);
});