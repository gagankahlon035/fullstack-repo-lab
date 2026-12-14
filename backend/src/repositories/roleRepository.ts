import type { Role } from '../types/Role'
import rolesData from '../data/roles.json'

let roles: Role[] = rolesData.map((person, index) => ({
    ...person,
    id: index + 1
}))

let nextId = roles.length + 1

export const roleRepository = {
    getRoles(): Role[] {
        return [...roles]
    },

    createRole(person: Role): Role {
        const newRole = {
            ...person,
            id: nextId++
        }

        roles.push(newRole)
        return newRole
    },

    deleteRole(id: number): boolean {
        const index = roles.findIndex(
            person => person.id === id
        )

        if (index === -1) {
            return false
        }

        roles.splice(index, 1)
        return true
    }
}