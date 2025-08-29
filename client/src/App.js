import { useLocation, createBrowserRouter, RouterProvider, Route, Outlet, Link } from 'react-router-dom'
/* 
import Single from './pages/Single';
import Write from './pages/Write';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from './components/Navbar'*/
import Footer from './components/Footer'
import Splash from './pages/Splash';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Levels from './pages/Levels'
import Invite from './pages/Invite';
import LeaderBoard from './pages/LeaderBoard'
import './index.css'
import '@fortawesome/fontawesome-free/css/all.min.css'




const Layout = () => {
  const location = useLocation();
  const noFooter = ['/'];

  return (
    <>
      {/*  <Navbar/> */}
      <Outlet />
      {!noFooter.includes(location.pathname) && <Footer />}
    </>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Splash />
      },
      {
        path: '/dashboard',
        element: <Dashboard />
      },
      {
        path: '/tasks',
        element: <Tasks />
      },
      {
        path: '/levels',
        element: <Levels />
      },
      {
        path: '/invite',
        element: <Invite />
      },
      {
        path: '/leaderboard',
        element: <LeaderBoard />
      }
    ]
  }
])



function App() {
  return (
    <div className="app">

      <div className="container">
        <div className="main-bg">
          <RouterProvider router={router} />
        </div>
      </div>
    </div>
  );
}


export default App;
