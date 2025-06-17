import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth"

import { AuthContext } from "./AuthContext"
import { auth } from "../firebase/firebase.init";
import { useEffect, useState } from "react";

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // console.log(user)

    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }
     const updateUser = (updatedUser) => {
        return updateProfile(auth.currentUser, updatedUser);
    };

     const logOutUser = () => {
        setLoading(true);
        return signOut(auth);
    }

    const loginUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }

    const provider = new GoogleAuthProvider();

    const handleGoogleLogin = () => {
        return signInWithPopup(auth, provider);
    }

    useEffect(() => {
        const loggedUser = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false)
        });
        return () => {
            loggedUser();
        }
    }, [])

    const userInfo ={
        createUser,
        user,
        setUser,
        updateUser,
        loading,
        setLoading,
        logOutUser,
        loginUser,
        handleGoogleLogin
    }

    return <AuthContext value={userInfo}>
        {children}
    </AuthContext>
}

export default AuthProvider;