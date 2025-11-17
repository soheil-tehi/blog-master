import React, { useEffect, useState } from 'react'
import './login.scss'
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../../store/authSlice';
import { useDispatch, useSelector } from 'react-redux';

function Login() {

  const [user, setUser] = useState({
    identifier: "",
    password: ""
  })

  const { userInfo, loading, error } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (userInfo) navigate("/");
  }, [userInfo])


  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(login(user));
  }


  return (
    <div className="auth">
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input value={user.identifier} onChange={e => setUser({ ...user, identifier: e.target.value })} required type="text" placeholder="username" />
        <input value={user.password} onChange={e => setUser({ ...user, password: e.target.value })} required type="password" placeholder="password" />
        <button password='submit' disabled={loading}>Login</button>
        {
          error && <p className='auth-error'>{error}</p>
        }
        <span>Don't you have an account? <Link className='auth-link' to={"/register"}>Register</Link> </span>
      </form>
    </div>
  )
}

export default Login