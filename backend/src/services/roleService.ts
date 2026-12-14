import type { Role } from '../types/Role'
import { roleRepository } from '../repositories/roleRepository'

export const roleService = {
    getRoles() {
        return roleRepository.getRoles()
    },

    createRole(person: Role) {
        const errors = {
            firstName: [] as string[],
            lastName: [] as string[],
            role: [] as string[]
        }

        if (person.firstName.trim().length < 3) {
            errors.firstName.push(
                'First name must be at least 3 characters.'
            )
        }

        if (!person.lastName.trim()) {
            errors.lastName.push('Last name is required.')
        }

        if (!person.role.trim()) {
            errors.role.push('Role is required.')
        }

        if (
            errors.firstName.length > 0 ||
            errors.lastName.length > 0 ||
            errors.role.length > 0
        ) {
            return {
                success: false,
                person: null,
                errors
            }
        }

        const newRole = roleRepository.createRole({
            ...person,
            firstName: person.firstName.trim(),
            lastName: person.lastName.trim(),
            role: person.role.trim()
        })

        return {
            success: true,
            person: newRole,
            errors
        }
    },

    deleteRole(id: number) {
        const deleted = roleRepository.deleteRole(id)

        return {
            success: deleted,
            message: deleted
                ? 'Role deleted successfully.'
                : 'Role not found.'
        }
    }
}