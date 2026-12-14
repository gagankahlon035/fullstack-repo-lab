import { Router } from 'express'
import { getAuth, clerkClient } from '@clerk/express'
import { roleController } from '../controllers/roleController'

const router = Router()

router.get('/', roleController.getRoles)

router.post('/', roleController.createRole)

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
                message: 'Only administrators can delete roles.'
            })
            return
        }

        next()
    } catch (error) {
        next(error)
    }
}, roleController.deleteRole)

export default router