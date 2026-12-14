
import React, { useState } from 'react';
import EmployeList from './ListEmploye';

const AddEmploye = ({ onEmployeeAdded }) => {

    const [firstName, setFullName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [emergencyContact, setEmergencyContact] = useState("");
    const [status, setStatus] = useState("active");

    const [employes, setEmployes] = useState([]);

    //api url
    const baseUrl = import.meta.env.VITE_BASE_API_URL
    console.log(`Api base url is : ${baseUrl}`)

    const handleSubmit = async (e) => {
        e.preventDefault();

        const employeData = {
            firstName,
            lastName,
            email,
            phone,
            emergencyContact,
            status
        };

        console.log("employe creation feild",employeData)

        try {
            const response = await fetch(
                `${baseUrl}/createEmploye`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(employeData)
                }
            );

            const data = await response.json();
            console.log("response data from the api", data)

            if (response.ok) {

                alert("Employe added successfully!");
                // we need to call teh funtion here wehen teh recoord si added sucess 
                // EmployeList.getEmployees();
                await onEmployeeAdded();

                setEmployes([...employes, data.employe || employeData]);

                setFullName("");
                setLastName("");
                setEmail("");
                setPhone("");
                setEmergencyContact("");
                setStatus("active")

            } else {
                console.log('error',data.message)
                alert(data.message || "Something went wrong");
            }

        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg">

                <h2 className="text-2xl font-bold mb-6">
                    Add Employee
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">

                    <label>First Name</label>
                    <input
                        type="text"
                        placeholder="Enter full name"
                        className="border rounded-md p-2"
                        value={firstName}
                        onChange={(e) => setFullName(e.target.value)}
                    />

                    <label>Last Name</label>
                    <input
                        type="text"
                        placeholder="Enter last name"
                        className="border rounded-md p-2"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter email"
                        className="border rounded-md p-2"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Contact</label>
                    <input
                        type="tel"
                        placeholder="Enter contact"
                        className="border rounded-md p-2"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />

                    <label>Emergency Contact</label>
                    <input
                        type="tel"
                        placeholder="Enter emergency contact"
                        className="border rounded-md p-2"
                        value={emergencyContact}
                        onChange={(e) => setEmergencyContact(e.target.value)}
                    />
                    <label>Status</label>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="border rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="active">Active</option>
                        <option value="separated">Separated</option>
                    </select>


                    <button
                        type="submit"
                        // onClick={handleSubmit}
                        className="bg-blue-600 text-white p-2 rounded-md cursor-pointer hover:bg-blue-700 mt-3"
                    >
                        Add Employee
                    </button>

                </form>
            </div>
        </div>
    );
};

export default AddEmploye;
