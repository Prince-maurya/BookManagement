import React, { Children, createContext, useState } from 'react'
import app from '../firebase/firebase.config';
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";


export const AuthContext = createContext();
const auth = getAuth(app);

const AuthProvider = () => {
    const [user,setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const createUser = (email, password)=>{
        return createUserWithEmailAndPassword
    }
  return (
    <AuthContext.Provider value={auth}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
