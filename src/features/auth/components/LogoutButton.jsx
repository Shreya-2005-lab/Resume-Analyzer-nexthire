import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"

const LogoutButton = () => {
    const { handleLogout } = useAuth()
    const navigate = useNavigate()
    const [loggingOut, setLoggingOut] = useState(false)
    const [logoutError, setLogoutError] = useState("")

    const handleClick = async () => {
        setLogoutError("")
        setLoggingOut(true)
        const loggedOut = await handleLogout()
        setLoggingOut(false)

        if (loggedOut) {
            navigate("/login", { replace: true })
        } else {
            setLogoutError("Could not log out. Please try again.")
        }
    }

    return (
        <div className="logout-control">
            <button
                type="button"
                className="logout-button"
                onClick={handleClick}
                disabled={loggingOut}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                {loggingOut ? "Logging out..." : "Log out"}
            </button>
            {logoutError && <p className="logout-error" role="alert">{logoutError}</p>}
        </div>
    )
}

export default LogoutButton
