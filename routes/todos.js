import express from 'express'
import Todo from '../models/todos.js'

const router = express.Router()

router.get('/dashboard', (req, res) => {
  try {
    res.send('TaskTrek Dashboard')
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
router.get('/', async (req, res) => {
  try {
    const todoFindAll = await Todo.find()
    res.status(200).json(todoFindAll)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const todosId = req.params.id
    const todo = await Todo.findById(todosId)

    if (!todo) return res.status(404).json({ message: 'Todo not found!' })

    res.status(200).json(todo)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const { task, tags, status } = req.body

    if (!task) return res.status(400).json({ message: 'Task is required!' })
    if (!tags || tags.length === 0) return res.status(400).json({ message: 'Tags are required!' })
    if (!status) return res.status(400).json({ message: 'Status is required!' })

    const newTodo = new Todo({ task, tags, status })
    const storedData = await newTodo.save()

    res.status(201).json(storedData)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id

    if (!id) return res.status(404).json({ message: 'ID is not found!' })

    const { task, tags, status } = req.body
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { $set: { task, tags, status } },
      { new: true, runValidators: true },
    )

    if (!updatedTodo) return res.status(404).json({ message: 'Todo not found!' })

    res.status(200).json(updatedTodo)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id

    if (!id) return res.status(404).json({ message: 'ID is not found!' })

    const deleted = await Todo.findByIdAndDelete(id)

    if (!deleted) return res.status(404).json({ message: 'Todo not found!' })

    res.status(200).json({
      message: 'Todo deleted successfully!',
      deleted,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
