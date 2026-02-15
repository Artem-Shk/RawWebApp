import express from 'express'

const app = express()
const PORT = 3001

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Content-Type', 'application/json')
  next()
})

const LINE_LABELS = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн']
const BAR_LABELS = ['A', 'B', 'C', 'D', 'E']
const PIE_LABELS = ['Категория 1', 'Категория 2', 'Категория 3', 'Категория 4']

// Line chart: random time series
app.get('/api/line', (req, res) => {
  res.json({
    data: LINE_LABELS.map((name) => ({ name, value: randomBetween(20, 100) })),
  })
})

// Bar chart: random categories
app.get('/api/bar', (req, res) => {
  res.json({
    data: BAR_LABELS.map((name) => ({ name, value: randomBetween(100, 500) })),
  })
})

// Pie chart: random proportions
app.get('/api/pie', (req, res) => {
  res.json({
    data: PIE_LABELS.map((name) => ({ name, value: randomBetween(80, 600) })),
  })
})

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`)
})
