import { useEffect, useState } from 'react'
import { Show, useUser, useAuth } from '@clerk/react'
import type { Role } from '../types/Role'
import { OrganizationForm } from './OrganizationForm'
import { organizationService } from '../services/organizationService'

export function Organization() {
    const [roles, setRoles] = useState<Role[]>([])

    const { user } = useUser()
    const { getToken } = useAuth()

    const isAdmin = user?.publicMetadata.role === 'admin'

    useEffect(() => {
        async function loadRoles() {
            try {
                const data = await organizationService.getRoles()
                setRoles(data)
            } catch (error) {
                console.error('Failed to load organization roles:', error)
            }
        }

        loadRoles()
    }, [])

    function addRole(person: Role) {
        setRoles(currentRoles => [...currentRoles, person])
    }

    async function handleDelete(id: number) {
        if (!isAdmin) return

        if (!window.confirm('Are you sure you want to delete this role?')) {
            return
        }

        try {
            const token = await getToken()

            if (!token) {
                throw new Error('Please sign in first.')
            }

            await organizationService.deleteRole(id, token)

            setRoles(currentRoles =>
                currentRoles.filter(person => person.id !== id)
            )
        } catch (error) {
            console.error('Failed to delete role:', error)
            alert('Failed to delete role.')
        }
    }

    return (
        <main>
            <h2>Organization</h2>

            {roles.map((person, index) => (
                <div
                    className="organization-row"
                    key={person.id ?? index}
                >
                    <span>
                        {person.firstName} {person.lastName}
                    </span>

                    <span>{person.role}</span>

                    {isAdmin && person.id !== undefined && (
                        <button
                            type="button"
                            onClick={() => handleDelete(person.id!)}
                        >
                            Delete
                        </button>
                    )}
                </div>
            ))}

            <Show when="signed-in">
                <OrganizationForm onAddRole={addRole} />
            </Show>

            <Show when="signed-out">
                <p>Please sign in to add an organization role.</p>
            </Show>
        </main>
    )
}