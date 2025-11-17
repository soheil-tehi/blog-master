import { createBrowserRouter, Outlet, Navigate } from 'react-router-dom'
import { Home, Register, Login, Single, Write } from './pages';
import { Navbar, Footer } from './components';
import { useSelector } from 'react-redux';

const ProtectedLayout = () => {
    const { userInfo } = useSelector(state => state.auth);
    if (!userInfo) {
        return <Navigate to="/login" replace />;
    }
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    )
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <ProtectedLayout />,
        children: [
            { path: '/', element: <Home /> },
            { path: '/post/:id', element: <Single /> },
            { path: '/write', element: <Write /> }
        ]
    },
    { path: '/register', element: <Register /> },
    { path: '/login', element: <Login /> },
])

export default router;
