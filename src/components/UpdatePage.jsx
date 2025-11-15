import axios from 'axios';
import React, { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
function UpdatePage() {
const [UpdateEmp , SetUpdateEmp] = useState({
    'id': 0 ,
    'name' : '',
    'email':'',
    'password':''
})

const {id} = useParams();

const navigate = useNavigate();

const inputHandler = (e) =>{
    const {name,value} = e.target
    SetUpdateEmp((old) => ({...old,[name]:value}))
}

useEffect(() => {
  if (id) { 
    axios.get(`https://employee-crud-django-f1fl.onrender.com/getById/${id}`)
      .then((res) => SetUpdateEmp(res.data))
      .catch((err) => console.log("Error fetching data:", err));
  }
}, [id]);

const update = (e) => {
  e.preventDefault();

   axios.put(`https://employee-crud-django-f1fl.onrender.com/update/${id}`, UpdateEmp)
    .then((res) => {
      console.log('Response:', res.data);
      navigate('/EmployeeDashboard');
    })
    .catch((err) => {
      console.error('Error updating employee:', err);
    });
};

return(
    <div
      className="flex justify-center items-center h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-80 sm:w-96">
        <h2 className="text-2xl font-semibold text-black mb-6 text-center">
          Update
        </h2>
         <form onSubmit={update} className="flex flex-col space-y-4">
         <input
            type="number"
            name="id"
            placeholder="ID"
            className="p-2 rounded-lg border-none outline-none bg-white/70 focus:ring-2 focus:ring-blue-400"
            value={UpdateEmp.id}
            onChange={inputHandler}
            required
          />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="p-2 rounded-lg border-none outline-none bg-white/70 focus:ring-2 focus:ring-blue-400"
            value={UpdateEmp.name}
            onChange={inputHandler}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="p-2 rounded-lg border-none outline-none bg-white/70 focus:ring-2 focus:ring-blue-400"
            value={UpdateEmp.email}
            onChange={inputHandler}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="p-2 rounded-lg border-none outline-none bg-white/70 focus:ring-2 focus:ring-blue-400"
            value={UpdateEmp.password}
            onChange={inputHandler}
            required
          />

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
           Update
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdatePage
