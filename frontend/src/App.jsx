import { useState, useEffect } from 'react'
import AddEmploye from './components/AddEmploye'
import EmployeList from './components/ListEmploye'
// import { useState, useEffect } from 'react'


function App() {

  const [employees, setEmployees] = useState([]);
 
  const baseUrl = import.meta.env.VITE_BASE_API_URL


async function getEmployees() {
  try {
    const response = await fetch(`${baseUrl}/getAllEmploye`);
    const data = await response.json();
    if (response.ok) {
      setEmployees(data.employeslist || []);
    }
  } catch (error) {
    console.log(error);
  }
}

useEffect(() => {
  getEmployees();
}, []);


  return (
    <>
    <div className="min-h-screen bg-gray-100 p-6">

            <h2 className="text-2xl font-bold mb-6">
                Employee Management
            </h2>

            <div className="flex gap-6">

                {/* Left */}
                <div className="w-1/2">
                    <AddEmploye onEmployeeAdded={getEmployees} />
                </div>

                {/* Right */}
                <div className="w-1/2">
                    <EmployeList employees={employees} onRefresh={getEmployees} />
                </div>

            </div>

        </div>
    </>
  )
}

export default App
