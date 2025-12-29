import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'react-toastify'

export default function Users() {
  const [users, setUsers] = useState(() => {
    // ✅ قراءة من localStorage عند البداية
    const savedUsers = localStorage.getItem("users")
    return savedUsers ? JSON.parse(savedUsers) : []
  })

  const [showForm, setShowForm] = useState(false)
  const [newUser, setNewUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    username: "",
    city: ""
  })

  async function fetchUsers() {
    try {
      // لو مفيش بيانات في localStorage، هجيب من الـ API
      if (users.length === 0) {
        const response = await axios.get('https://fakestoreapi.com/users')
        setUsers(response.data)
        localStorage.setItem("users", JSON.stringify(response.data))
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // ✅ تحديث localStorage كل ما users يتغير
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users))
  }, [users])

  // دالة لحفظ المستخدم الجديد
  async function saveNewUser() {
    const userObj = {
      id: Date.now(),
      name: { firstname: newUser.firstname, lastname: newUser.lastname },
      email: newUser.email,
      username: newUser.username,
      address: { city: newUser.city }
    }

    setUsers([...users, userObj])

    try {
      await axios.post("https://fakestoreapi.com/users", userObj)
    } catch (error) {
      console.error("Error saving user to API", error)
    }

    setShowForm(false)
    setNewUser({ firstname: "", lastname: "", email: "", username: "", city: "" })
  }

  // ✅ دالة لحذف المستخدم
  async function deleteUser(id) {
    try {
      await axios.delete(`https://fakestoreapi.com/users/${id}`)
      setUsers(users.filter(user => user.id !== id))
      toast.error("User deleted successfully")
    } catch (error) {
      console.error("Error deleting user", error)
    }
  }

  return (
    <div className="container my-5"  >
      <h2 className="text-center mb-4">Users List</h2>

      <div className="row"style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: "50vh",
        padding: "2rem"
        }}>
        {users.map((user, index) => (
          <motion.div
            key={user.id}
            className="col-md-4 mb-3"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="card shadow h-100">
              <div className="card-body">
                <h5 className="card-title">
                  {user.name.firstname} {user.name.lastname}
                </h5>
                <p className="card-text">
                  <span className="fw-bold">Email:</span> {user.email}
                </p>
                <p className="card-text">
                  <span className="fw-bold">Username:</span> {user.username}
                </p>
                <p className="card-text">
                  <span className="fw-bold">City:</span> {user.address.city}
                </p>
                <button 
                  onClick={() => deleteUser(user.id)} 
                  className="btn btn-danger btn-sm mt-2"
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {/* ✅ كارت جديد لإضافة مستخدم */}
        <motion.div
          className="col-md-4 mb-3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: users.length * 0.2 }}
        >
          <div
            className="card shadow h-100 d-flex align-items-center justify-content-center"
            style={{ cursor: "pointer", minHeight: "200px" }}
            onClick={() => setShowForm(true)}
          >
            <h5 className="text-primary">+ Add New User</h5>
          </div>
        </motion.div>
      </div>

      {/* ✅ Modal مع Animation */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            className="modal show fade d-block"
            tabIndex="-1"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Add User Details</h5>
                  <button type="button" className="btn-close" onClick={() => setShowForm(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-md-6 form-floating">
                      <input type="text" className="form-control" id="firstname" placeholder="Enter First Name"
                        value={newUser.firstname} onChange={(e) => setNewUser({ ...newUser, firstname: e.target.value })} />
                      <label htmlFor="firstname">First Name</label>
                    </div>
                    <div className="col-md-6 form-floating">
                      <input type="text" className="form-control" id="lastname" placeholder="Enter Last Name"
                        value={newUser.lastname} onChange={(e) => setNewUser({ ...newUser, lastname: e.target.value })} />
                      <label htmlFor="lastname">Last Name</label>
                    </div>
                    <div className="col-md-6 form-floating">
                      <input type="email" className="form-control" id="email" placeholder="Enter Email Address"
                        value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
                      <label htmlFor="email">Email Address</label>
                    </div>
                    <div className="col-md-6 form-floating">
                      <input type="text" className="form-control" id="username" placeholder="Choose a Username"
                        value={newUser.username} onChange={(e) => setNewUser({ ...newUser, username: e.target.value })} />
                      <label htmlFor="username">Username</label>
                    </div>
                    <div className="col-md-12 form-floating">
                      <input type="text" className="form-control" id="city" placeholder="Enter City"
                        value={newUser.city} onChange={(e) => setNewUser({ ...newUser, city: e.target.value })} />
                      <label htmlFor="city">City</label>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button onClick={saveNewUser} className="btn btn-success">Save</button>
                  <button onClick={() => setShowForm(false)} className="btn btn-secondary">Cancel</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
