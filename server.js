/* senha do banco de dados: 6491Fe
   usuario: felipevalentim1910 */
import express from 'express'
import { PrismaClient } from '@prisma/client'
import cors from 'cors'


const prisma = new PrismaClient()
const app = express()
const users = []
app.use(express.json())
app.use(cors())

app.post('/usuarios', async (req, res) => {

    await prisma.user.create({
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    users.push(req.body)

    res.status(201).json(req.body)


})
app.get('/usuarios', async (req, res) => {

    let users = []

    if (req.query) {
        users = await prisma.user.findMany({
            where: {
                name: req.query.name,
                email: req.query.email,
                age: req.query.age
            }
        })

    } else {
        users = awaitprisma.user.findMany()
    }
    const user = await prisma.user.findMany()

    res.status(200).json(users)
})

app.put('/usuarios/:id', async (req, res) => {

    await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }


    })
    res.status(201).json(req.body)
})

app.delete('/usuarios/:id', async (req, res) => {

    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(201).json({ message: 'usuario deletado' })
})



app.listen(3000)


/*
Criar nossa API de Usuarios 

- editar os usuarios 
- deletar usuarios 
*/

