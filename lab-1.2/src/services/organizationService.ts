import type { Role } from '../types/Role'
import { organizationRepo } from '../repositories/organizationRepo'

export const organizationService = {
    async getRoles(): Promise<Role[]> {
        return await organizationRepo.getRoles()
    },

    async createRole(person: Role, token: string) {
        return await organizationRepo.createRole({
            ...person,
            firstName: person.firstName.trim(),
            lastName: person.lastName.trim(),
            role: person.role.trim()
        }, token)
    },

    async deleteRole(id: number, token: string) {
        return await organizationRepo.deleteRole(id, token)
    }
}