
import React, { useEffect, useState } from 'react';

const EmployeList = ({ employees, onRefresh }) => {

    // const [employees, setEmployees] = useState([]);
    //edit the employe
    const [isEditing, setIsEditing] = useState(false)
    const [selectedEmploye, setSelectedEmploye] = useState(null)

    const baseUrl = import.meta.env.VITE_BASE_API_URL

    const getEmployees = async () => {

        try {
            const response = await fetch(
                `${baseUrl}/getAllEmploye`
            );



            const data = await response.json();

            if (response.ok) {
                setEmployees(data.employeslist);
            }
            console.log("employe list", data.employeslist)

        } catch (error) {
            console.log(error);
        }
    };

    const deleteEmployee = async (id) => {
        console.log("request id for delete ", id)
        try {
            console.log("delete api call");

            const response = await fetch(
                `${baseUrl}/delete/${id}`,
                {
                    method: "DELETE"
                }
            );
            console.log("respone", response.data);

            const data = await response.json();
            console.log("deleted employe ", data)
            console.log("Delete status:", response.status);

            if (response.ok) {
                alert("Employe deleted successfully!");

                // Refresh employee list
                // await getEmployees();
                if (onRefresh) {
                    await onRefresh();
                }
            } else {
                alert(data.message || "Failed to delete employe");
            }

        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    };

    const updateEmploye = async () => {
        console.log("update employe funtion hit")
        try {
            const response = await fetch(
                `${baseUrl}/editEmploye/${selectedEmploye.id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(selectedEmploye)
                }
            );

            const result = await response.json()

            if (response.ok) {
                console.log("employe got edited")
                alert("Employe got edited")

                setIsEditing(false);
                setSelectedEmploye(null);

                if (onRefresh) {
                    await onRefresh();
                }
            }
            else {
                console.log('error while editing the employe', result.message)
                alert("Error In update")
            }

        } catch (error) {
            console.log(error);
            alert("Server error");

        }
    }



    // useEffect(() => {
    //     getEmployees();
    // }, []);

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm">

            <h3 className="text-xl font-semibold mb-5">
                Employee List
            </h3>
            <div>
                {employees.map((employee) => (

                    <div
                        key={employee.id}
                        className="border rounded-lg p-4 mb-3 flex justify-between items-center"
                    >
                        <div className=''>
                            <h4 className="font-semibold">
                                {employee.firstName} {employee.lastName}
                            </h4>

                            <p className="text-gray-600 text-sm">
                                {employee.email}
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-600 text-sm">
                                Contact: {employee.phone}
                            </p>
                            <p className="text-green-600 text-sm">
                                Status: {employee.status}
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                setSelectedEmploye(employee);
                                setIsEditing(true);
                            }}
                            className="bg-blue-500 cursor-pointer text-white px-2 py-1 rounded-md hover:bg-blue-600 mt-2"
                        >
                            Edit
                        </button>
                        <button
                            onClick={() => deleteEmployee(employee.id)}
                            className="bg-red-500 cursor-pointer text-white px-2 py-1 rounded-md hover:bg-red-600 mt-2"
                        >
                            Delete
                        </button>

                    </div>


                ))}
            </div>

            {isEditing && selectedEmploye && (
                <div className="bg-white border p-6 rounded-lg shadow-md mt-5">

                    <h2 className="text-xl font-bold mb-4">
                        Edit Employee
                    </h2>
                    <label>First Name</label>
                    <input
                        type="text"
                        value={selectedEmploye.firstName}
                        onChange={(e) =>
                            setSelectedEmploye({
                                ...selectedEmploye,
                                firstName: e.target.value
                            })
                        }
                        className="border p-2 rounded w-full mb-3"
                    />
                    <label>Last Name</label>
                    <input
                        type="text"
                        value={selectedEmploye.lastName}
                        onChange={(e) =>
                            setSelectedEmploye({
                                ...selectedEmploye,
                                lastName: e.target.value
                            })
                        }
                        className="border p-2 rounded w-full mb-3"
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        value={selectedEmploye.email}
                        onChange={(e) =>
                            setSelectedEmploye({
                                ...selectedEmploye,
                                email: e.target.value
                            })
                        }
                        className="border p-2 rounded w-full mb-3"
                    />

                    <label className="block mb-1 font-medium">Status</label>

                    <select
                        value={selectedEmploye.status}
                        onChange={(e) =>
                            setSelectedEmploye({
                                ...selectedEmploye,
                                status: e.target.value
                            })
                        }
                        className="border p-2 rounded w-full mb-3"
                    >
                        <option value="active">Active</option>
                        <option value="separated">Separated</option>
                    </select>

                    <button
                        onClick={() => setIsEditing(false)}
                        className="bg-gray-500 cursor-pointer text-white mr-4  px-4 py-2 rounded"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={updateEmploye}
                        className="bg-blue-600 text-white   px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
                    >
                        Save
                    </button>

                </div>
            )}


        </div>
    );
};

export default EmployeList;