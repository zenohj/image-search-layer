const express = require('express');
const fetch = require('node-fetch');
const app = express();
const PORT = process.env.PORT || 3000;

let recentSearches = [];

app.use(express.static('public'));
app.get('/', (req, res) => res.sendFile(__dirname + '/views/index.html'));

app.get('/api/imagesearch/:query', async (req, res) => {
  const { query } = req.params;
  const page = req.query.page || 1;

  recentSearches.unshift({ term: query, when: new Date().toISOString() });
  recentSearches = recentSearches.slice(0, 10);

  const apiUrl = `https://image-search-abstraction-layer.freecodecamp.rocks/query/${encodeURIComponent(query)}?page=${page}`;
  const response = await fetch(apiUrl);
  const data = await response.json();

  const results = data.map(item => ({
    imageUrl: item.image.url,
    description: item.image.alt,
    pageUrl: item.page
  }));

  res.json(results);
});

app.get('/api/latest/imagesearch', (req, res) => {
  res.json(recentSearches);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));