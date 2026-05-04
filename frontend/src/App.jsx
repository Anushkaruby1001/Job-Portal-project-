import React from 'react';
import Navbar from './components/shared/Navbar'; 
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from './redux/authSlice';
import axios from 'axios';
import { USER_API_END_POINT } from './utils/constant';


import Home from './components/Home';
import Login from './components/auth/login';
import SignUp from './components/auth/signup';
import Jobs from './components/Jobs';
import Browse from './components/Browse';
import Profile from './components/Profile';
import JobDescription from './components/JobDescription';
import Companies from './components/admin/Companies';
import CompanyCreate from './components/admin/CompanyCreate';
import CompanySetup from './components/admin/CompanySetup';
import AdminJobs from './components/admin/AdminJobs';
import PostJob from './components/admin/PostJob';
import Applicants from './components/admin/Applicants';
import ProtectedRoute from './components/admin/ProtectedRoute';
import SavedJobs from './components/SavedJobs';

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/signup',
    element: <SignUp />
  },
  {
    path:'/jobs',
    element:<Jobs/>
  },
  {
    path:'/description/:id',
    element:<JobDescription/>
  },
  {
    path:'/Browse',
    element:<Browse/>
  },
   {
    path:'/Profile',
    element:<Profile/>
  },
  {
    path: '/admin/companies',
    element:<ProtectedRoute><Companies/></ProtectedRoute>
  },
  {
    path:'/admin/companies/create',
    element:<ProtectedRoute><CompanyCreate/></ProtectedRoute>
  },
  {
    path:'/admin/companies/:id',
    element:<ProtectedRoute><CompanySetup/></ProtectedRoute>
  },
  {
    path:'/admin/Jobs',
    element:<ProtectedRoute><AdminJobs/></ProtectedRoute>
  },
  {
    path:'/admin/Jobs/create',
    element:<ProtectedRoute><PostJob/></ProtectedRoute>
  },
  {
    path:'/admin/Jobs/:id/applicants',
    element:<ProtectedRoute><Applicants/></ProtectedRoute>
  },
  {
    path:'/saved-jobs',
    element:<SavedJobs/>
  }
]);
function AppWrapper({ children }) {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${USER_API_END_POINT}/getuser`, {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setUser(res.data.data));
        }
      } catch (err) {
        console.log('Auto-fetch user failed:', err);
      }
    };

    if (!user) {
      fetchUser();
    }
  }, [dispatch, user]);

  return children;
}


export default function App() {
  return (
    <AppWrapper>
      <div className="p-10">
        <RouterProvider router={appRouter} />
      </div>
    </AppWrapper>
  );
}
