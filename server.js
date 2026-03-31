const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/contato', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contato.html'));
});

app.get('/voleibol', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'voleibol.html'));
});

app.get('/futebol', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'futebol.html'));
});

app.get('/basquete', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'basquete.html'));
});
/*
app.get('/quotes', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'quotes.html'));
});

app.get('/gallery', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'gallery.html'));
});

app.get('/api/simpsons/random', async (req, res) => {
  try {
    const response = await fetch('https://thesimpsonsquoteapi.glitch.me/quotes');
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      erro: 'Não foi possível buscar a citação.'
    });
  }
});

app.get('/api/simpsons/list', async (req, res) => {
  try {
    const response = await fetch('https://thesimpsonsquoteapi.glitch.me/quotes?count=8');
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      erro: 'Não foi possível buscar a lista de citações.'
    });
  }
});
*/
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
