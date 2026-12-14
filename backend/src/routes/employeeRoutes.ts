import { Router } from 'express'
import { getAuth, clerkClient } from '@clerk/express'
import { employeeController } from '../controllers/employeeController'

const router = Router()

router.get('/', employeeController.getEmployees)

router.post('/', employeeController.createEmployee)

router.delete('/:id', async (req, res, next) => {
    try {
        const { userId } = getAuth(req)

        if (!userId) {
            res.status(401).json({
                message: 'Please sign in first.'
            })
            return
        }

        const user = await clerkClient.users.getUser(userId)

        if (user.publicMetadata.role !== 'admin') {
            res.status(403).json({
                message: 'Only administrators can delete employees.'
            })
            return
        }

        next()
    } catch (error) {
        next(error)
    }
}, employeeController.deleteEmployee)

export default router