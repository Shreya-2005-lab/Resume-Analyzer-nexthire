import { createContext, useEffect, useRef, useState } from "react";
import { getMe } from "./services/auth.api";


export const AuthContext = createContext()


export const AuthProvider = ({ children }) => { 

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const hasRestoredSession = useRef(false)

    useEffect(() => {
        if (hasRestoredSession.current) return
        hasRestoredSession.current = true

        const restoreSession = async () => {
            try {
                const data = await getMe()
                setUser(data.user)
            } catch (error) {
                setUser(null)
                if (error.response?.status !== 401) {
                    console.error("Could not restore the user session:", error.response?.data || error.message)
                }
            } finally {
                setLoading(false)
            }
        }

        restoreSession()
    }, [])


    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading}} >
            {children}
        </AuthContext.Provider>
    )

    
}