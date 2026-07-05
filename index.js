import express from "express";
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render("index", { word: null, error: false, data: null });
});

app.get('/search', async (req, res) => {
    const word = req.query.word;
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        const data = await response.json();

        if (!Array.isArray(data)) {
            return res.render('index', { word, error: true, data: null });
        }
        res.render('index', { word, error: false, data: data[0] });
    } catch (err) {
        res.render('index', { word, error: true, data: null });
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});