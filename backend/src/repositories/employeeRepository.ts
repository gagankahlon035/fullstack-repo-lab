import type { Employee } from '../types/Employee'
import employeesData from '../data/employees.json'

let employees: Employee[] = employeesData.map((employee, index) => ({
    ...employee,
    id: index + 1
}))

let nextId = employees.length + 1

export const employeeRepository = {
    getEmployees(): Employee[] {
        return [...employees]
    },

    getDepartments(): string[] {
        return [...new Set(employees.map(employee => employee.department))]
    },

    createEmployee(employee: Employee): Employee {
        const newEmployee = {
            ...employee,
            id: nextId++
        }

        employees.push(newEmployee)
        return newEmployee
    },

    getEmployeesByDepartment(department: string): Employee[] {
        return employees.filter(
            employee => employee.department === department
        )
    },

    deleteEmployee(id: number): boolean {
        const index = employees.findIndex(
            employee => employee.id === id
        )

        if (index === -1) {
            return false
        }

        employees.splice(index, 1)
        return true
    }
}