import express from 'express'

const app = express()
const PORT = 5000
app.use(express.json())

app.get('/', (req,res) => {
    res.send("hello from server!")
})

app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`)
})