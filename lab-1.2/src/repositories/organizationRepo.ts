import type { Role } from '../types/Role'

const API_URL = 'http://localhost:3000/api/roles'

export const organizationRepo = {
    async getRoles(): Promise<Role[]> {
        const response = await fetch(API_URL)

        if (!response.ok) {
            throw new Error('Failed to fetch organization roles.')
        }

        return response.json()
    },

    async createRole(person: Role, token: string) {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(person)
        })

        if (!response.ok && response.status !== 400) {
            throw new Error('Failed to create organization role.')
        }

        return response.json()
    },

    async deleteRole(id: number, token: string) {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })

        if (!response.ok) {
            throw new Error('Failed to delete organization role.')
        }

        return response.json()
    }
}