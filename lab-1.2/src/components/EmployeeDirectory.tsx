import { useUser, useAuth } from '@clerk/react'
import type { Employee } from '../types/Employee'
import { employeeService } from '../services/employeeService'

interface EmployeeDirectoryProps {
    employees: Employee[]
    onDeleteEmployee: (id: number) => void
}

export function EmployeeDirectory({
    employees,
    onDeleteEmployee
}: EmployeeDirectoryProps) {

    const { user } = useUser()
    const { getToken } = useAuth()

    const isAdmin = user?.publicMetadata.role === 'admin'

    async function handleDelete(id: number) {
        if (!isAdmin) return

        if (!window.confirm('Are you sure you want to delete this employee?')) {
            return
        }

        try {
            const token = await getToken()

            if (!token) {
                throw new Error('Please sign in first.')
            }

            await employeeService.deleteEmployee(id, token)

            onDeleteEmployee(id)
        } catch (error) {
            console.error('Failed to delete employee:', error)
            alert('Failed to delete employee.')
        }
    }

    return (
        <section>
            <h2>Employee Directory</h2>

            {employees.map((employee, index) => (
                <div
                    className="employee-row"
                    key={employee.id ?? index}
                >
                    <p>
                        {employee.firstName} {employee.lastName}
                    </p>

                    <p>{employee.department}</p>

                    {isAdmin && employee.id !== undefined && (
                        <button
                            type="button"
                            onClick={() => handleDelete(employee.id!)}
                        >
                            Delete
                        </button>
                    )}
                </div>
            ))}
        </section>
    )
}