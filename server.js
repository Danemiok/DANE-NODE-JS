import express from 'express'
const app = express()
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World')
})

let users = []

// list
app.get('/users', (req, res) => {
  res.send(users)
})



// create
app.post('/user', (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name,
  }
  users.push(user)
  res.status(201).send(user)
})

// update
app.put('/user/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const user = users.find(u => u.id === id)
  if (!user) {
    res.status(404).send({ message: 'User not found' })
  }
  user.name = req.body.name
  // console.log(user);
  res.send(user)
})

// Delete
app.delete('/user/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const user = users.find(u => u.id === id)
  if (!user) {
    res.status(404).send({ message: 'User not found' })
  }
  users = users.filter(u => u.id !== id)
  res.send(user)
})


app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})