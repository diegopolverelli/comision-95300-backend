import { Router } from 'express'
import multer from 'multer'
import User from '../models/User.js'

const router = Router()

const upload = multer({
    dest: 'uploads/'
})

router.get('/', async (req, res) => {
    const users = await User.find()
    res.json(users)
})

router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' })
        res.json(user)
    } catch (error) {
        res.status(500).send('Error del servidor')
    }
})

router.post('/', async (req, res) => {
    try {
        console.log('creando usuario', req.body)
        if (!req.body.email) return res.status(400).send('Falta el email')

        if (req.body.role === 'admin') {
            console.log('Creando usuario administrador')
        }

        const user = await User.create(req.body)
        res.status(201).json(user)
    } catch (error) {
        res.status(500).send('Error del servidor')
    }
})

router.put('/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body)
        if (!user) return res.status(404).json({ status: 'fail', msg: 'Usuario no existe' })
        res.json(user)
    } catch (error) {
        console.log(error)
        res.status(500).send('Error del servidor')
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) return res.status(404).json({ message: 'No se encontró el user' })
        res.json({ message: 'Usuario eliminado' })
    } catch (error) {
        res.status(500).send('Error')
    }
})

router.post('/documents', upload.single('document'), (req, res) => {
    res.json({
        status: 'success',
        file: req.file
    })
})

export default router
