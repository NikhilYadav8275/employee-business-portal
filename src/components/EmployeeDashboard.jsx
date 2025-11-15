import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function EmployeeDashboard() {
  const [employee, SetEmployee] = useState([])
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get('https://employee-crud-django-f1fl.onrender.com/getAll')
      .then((res) => {
        SetEmployee(res.data)
      })
      .catch((err) => {
        console.log('Error fetching employees:', err)
      })
  }, [])

  const handledelete = (id) => {
    axios
      .delete(`https://employee-crud-django-f1fl.onrender.com/delete/${id}`)
      .then((response) => {
        console.log('Deleted:', response.data)
        SetEmployee((prevEmployees) =>
          prevEmployees.filter((emp) => emp.id !== id)
        )
        alert('Employee deleted successfully!')
      })
      .catch((err) => {
        console.error('Error deleting employee:', err)
        if (err.response && err.response.status === 404) {
          alert('Error 404: Employee not found!')
        } else {
          alert('Something went wrong while deleting!')
        }
      })
  }

  const showEmployee = (id) => {
  console.log("Navigating with id:", id);
  navigate(`/update/${id}`);
};


  return (
    <div
      className="relative min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center px-6 py-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Light overlay for consistency */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>

      {/* Content Section */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 drop-shadow-sm text-center tracking-wide">
          Employee Dashboard
        </h1>

        {/* Glassmorphic Table Container */}
        <div className="bg-white/30 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden border border-white/50">
          <div className="overflow-x-auto">
            <table className="min-w-full text-center text-gray-800">
              <thead className="bg-linear-to-r from-rose-500/80 to-purple-500/80 text-white backdrop-blur-md">
                <tr>
                  <th className="py-3 px-4 font-semibold">#</th>
                  <th className="py-3 px-4 font-semibold">ID</th>
                  <th className="py-3 px-4 font-semibold">Name</th>
                  <th className="py-3 px-4 font-semibold">Email</th>
                  <th className="py-3 px-4 font-semibold">Password</th>
                  <th className="py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employee.length > 0 ? (
                  employee.map((emp, index) => (
                    <tr
                      key={emp.id || index}
                      className="hover:bg-white/40 transition duration-300 border-b border-white/30"
                    >
                      <td className="py-3 px-4">{index + 1}</td>
                      <td className="py-3 px-4">{emp.id}</td>
                      <td className="py-3 px-4">{emp.name}</td>
                      <td className="py-3 px-4">{emp.email}</td>
                      <td className="py-3 px-4">{emp.password}</td>
                      <td className="py-3 px-4 space-x-3">
                        <button
                          onClick={() => handledelete(emp.id)}
                          className="bg-rose-500/90 hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded-full shadow-md transition-transform transform hover:scale-105"
                        >
                          Delete
                        </button>
                        <button
                        onClick={()=>showEmployee(emp.id)}
                        className="bg-green-500/90 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-full shadow-md transition-transform transform hover:scale-105">
                          Update
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="py-8 italic text-gray-700 text-lg"
                    >
                      No employee data found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-10">
          <Link
            to={"/"}
            className="bg-linear-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition duration-300 transform hover:scale-105"
          >
            ← Back to Welcome
          </Link>
        </div>
      </div>
    </div>
  )
}

export default EmployeeDashboard
