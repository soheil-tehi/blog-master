import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

import axios from '../../api/axios'


function Register() {

  const [error, setError] = useState("");
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });


  const navigate = useNavigate();

  const handleRegister = (e) => {

    e.preventDefault()
    if (userData.password !== userData.confirmPassword) {
      alert("passwords don't match");
      return;
    }

    const user = {
      username: userData.username,
      email: userData.email,
      password: userData.password,
    }

    axios.post("/auth/register", user)
      .then(res => {
        alert("user registered successfully ✌️");
        navigate("/login")
      })
      .catch(err => {
        setError(err.response.data.message)
        console.log(err);
      })
  }

  return (
    <div className="auth">
      <h1>Register</h1>
      <form onSubmit={handleRegister}>
        <input value={userData.username} onChange={e => { setUserData({ ...userData, username: e.target.value }) }} required type="text" placeholder="username" />
        <input value={userData.email} onChange={e => { setUserData({ ...userData, email: e.target.value }) }} required type="text" placeholder="email" />
        <input value={userData.password} onChange={e => { setUserData({ ...userData, password: e.target.value }) }} required type="password" placeholder="password" />
        <input value={userData.confirmPassword} onChange={e => { setUserData({ ...userData, confirmPassword: e.target.value }) }} required type="password" placeholder="password" />
        <button type='submit'>Register</button>
        {
          error && <p className='auth-error'>{error}</p>
        }
        <span>Do you have an account? <Link className='auth-link' to={"/login"}>Login</Link> </span>
      </form>
    </div>
  )
}

export default Register