import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
import LoadingSpinner from '../Pages/LoadingSpinner';

const PrivateRoute = ({children}) => {
  const location=useLocation()

  
    const {user,loading} = use(AuthContext)

  if(loading){
    return <LoadingSpinner/>
  }
    if(user && user?.email){

        return  children
    }
    return <Navigate state={location.pathname} to='/login'></Navigate>
       
   
};

export default PrivateRoute;