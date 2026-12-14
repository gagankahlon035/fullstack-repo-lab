import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
import './App.css'

import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { Organization } from './components/Organization'
import { EmployeeDirectory } from './components/EmployeeDirectory'
import { EmployeeForm } from './components/EmployeeForm'

import type { Employee } from './types/Employee'
import { employeeService } from './services/employeeService'

function App() {
    const [employees, setEmployees] = useState<Employee[]>([])
    const [departments, setDepartments] = useState<string[]>([])

    useEffect(() => {
        async function loadEmployeeData() {
            try {
                const data = await employeeService.getEmployeeData()
                setEmployees(data.employees)
                setDepartments(data.departments)
            } catch (error) {
                console.error('Failed to load employee data:', error)
            }
        }

        loadEmployeeData()
    }, [])

    function addEmployee(employee: Employee) {
        setEmployees(currentEmployees => [
            ...currentEmployees,
            employee
        ])
    }

    function deleteEmployee(id: number) {
        setEmployees(currentEmployees =>
            currentEmployees.filter(employee => employee.id !== id)
        )
    }

    return (
        <>
            <Header />
            <Navbar />

            <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '12px',
                padding: '15px'
            }}>
                <Show when="signed-out">
                    <SignInButton mode="modal">
                        <button>Sign In</button>
                    </SignInButton>

                    <SignUpButton mode="modal">
                        <button>Register</button>
                    </SignUpButton>
                </Show>

                <Show when="signed-in">
                    <UserButton />
                </Show>
            </div>

            <Routes>
                <Route
                    path="/"
                    element={<Navigate to="/employees" replace />}
                />

                <Route
                    path="/employees"
                    element={
                        <>
                            <EmployeeDirectory
                                employees={employees}
                                onDeleteEmployee={deleteEmployee}
                            />

                            <Show when="signed-in">
                                <EmployeeForm
                                    departments={departments}
                                    onAddEmployee={addEmployee}
                                />
                            </Show>

                            <Show when="signed-out">
                                <p>Please sign in to add an employee.</p>
                            </Show>
                        </>
                    }
                />

                <Route
                    path="/organization"
                    element={<Organization />}
                />
            </Routes>

            <Footer />
        </>
    )
}

export default App