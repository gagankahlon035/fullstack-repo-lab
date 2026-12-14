import type { SubmitEvent } from 'react'
import { useAuth } from '@clerk/react'
import { useFormInput } from '../hooks/useFormInput'
import type { Employee } from '../types/Employee'
import { employeeService } from '../services/employeeService'

interface EmployeeFormProps {
    departments: string[]
    onAddEmployee: (employee: Employee) => void
}

export function EmployeeForm({ departments, onAddEmployee }: EmployeeFormProps) {
    const { getToken } = useAuth()

    const firstName = useFormInput('')
    const lastName = useFormInput('')
    const department = useFormInput(departments[0] ?? '')

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()

        const employee: Employee = {
            firstName: firstName.value,
            lastName: lastName.value,
            department: department.value
        }

        try {
            const token = await getToken()

            if (!token) {
                throw new Error('Please sign in first.')
            }

            const result = await employeeService.createEmployee(employee, token)

            firstName.validate(() => result.errors.firstName)
            department.validate(() => result.errors.department)

            if (!result.success || !result.employee) {
                return
            }

            onAddEmployee(result.employee)

            firstName.reset()
            lastName.reset()
            department.setMessages([])
        } catch (error) {
            console.error('Failed to create employee:', error)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add Employee</h2>

            <label htmlFor="firstName">First Name:</label>
            <input
                type="text"
                id="firstName"
                value={firstName.value}
                onChange={(event) => firstName.setValue(event.target.value)}
            />

            {firstName.messages.map((message, index) => (
                <p key={index}>{message}</p>
            ))}

            <label htmlFor="lastName">Last Name:</label>
            <input
                type="text"
                id="lastName"
                value={lastName.value}
                onChange={(event) => lastName.setValue(event.target.value)}
            />

            <label htmlFor="department">Department:</label>
            <select
                id="department"
                value={department.value}
                onChange={(event) => department.setValue(event.target.value)}
            >
                {departments.map((departmentName) => (
                    <option key={departmentName} value={departmentName}>
                        {departmentName}
                    </option>
                ))}
            </select>

            {department.messages.map((message, index) => (
                <p key={index}>{message}</p>
            ))}

            <button type="submit">Add Employee</button>
        </form>
    )
}