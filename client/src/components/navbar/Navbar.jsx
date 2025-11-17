import { Link, Links } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { logout } from '../../store/authSlice'
import { useSelector } from 'react-redux'
import './navbar.scss'
function Navbar() {

  const dispatch = useDispatch()

  const { userInfo } = useSelector(state => state.auth)
  const handleLogout = () => {
    dispatch(logout());
  }

  return (
    <div className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/">
            <img src="/img/logo.png" alt="" />
          </Link>
        </div>
        <div className="navbar-links">
          <Link className='navbar-links_link' to={"/?cat=art"}><h6>ART</h6></Link>
          <Link className='navbar-links_link' to={"/?cat=science"}><h6>SCIENCE</h6></Link>
          <Link className='navbar-links_link' to={"/?cat=technology"}><h6>TECHNOLOGY</h6></Link>
          <Link className='navbar-links_link' to={"/?cat=cinema"}><h6>CINEMA</h6></Link>
          <Link className='navbar-links_link' to={"/?cat=design"}><h6>DESIGN</h6></Link>
          <Link className='navbar-links_link' to={"/?cat=food"}><h6>FOOD</h6></Link>
          <span className='navbar-username'>{userInfo?.username}</span>
          {
            userInfo ?
              <span onClick={handleLogout}> logout</span>
              :
              <Link className='navbar-login' to={'/login'}>login</Link>
          }
          <span className='navbar-write'><Link to={'/write'}>write</Link></span>
        </div>
      </div>
    </div>
  )
}

export default Navbar