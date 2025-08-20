import React, { createContext, useEffect, useState } from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import auth from "../Firebase/Firebase.config";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import Login from "../Components/Login/Login";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
export const AuthContext = createContext();
// import app from '../Firebase/Firebase.config.js'
// const auth=getAuth(app)


const AuthProvider = ({ children }) => {
  const bidsStored=()=>{
  const stored= localStorage.getItem('bidCounts')
  return stored? JSON.parse(stored) : {}
}
  const [user, setUser] = useState(null);

  const [loading,setLoading]= useState(true)

  const [bidCounts, setBidCounts] = useState(bidsStored);
 

  const handleBidCount = (itemId) => {
   setBidCounts((prev) => {
      const updated = {
        ...prev,
        [itemId]: (prev[itemId] || 0) + 1,
      };
      localStorage.setItem('bidCounts', JSON.stringify(updated));
      return updated;
    });
}
  const createUser = (email, password) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const logOut = (email, password) => {
    return signOut(auth, email, password);
  };
  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };
  const logIn = (email, password) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth, email, password);
   
  };
  const provider = new GoogleAuthProvider();
  const googleLogin = () => {
    return signInWithPopup(auth, provider);
  };

  useEffect(() => {
    const unsubsribe = onAuthStateChanged(auth, (currentUser) => {

      setUser(currentUser);
      setLoading(false)
    })
      return () => {
        unsubsribe();
      };
    
  }, []);
  const authData = {
    user,
    setUser,
    createUser,
    logOut,
    updateUser,
    logIn,
    googleLogin,
    handleBidCount,
    bidCounts,
    loading,
    setLoading
  };
  return (
    <AuthContext.Provider value={authData}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
