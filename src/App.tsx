import { useState, useEffect } from 'react'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import TodoApp from './components/TodoApp'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isSignUp, setIsSignUp] = useState(false)

  // Check session on mount
  useEffect(() => {
    const sessionToken = localStorage.getItem('auth_token')
    const sessionUser = localStorage.getItem('current_user')
    if (sessionToken && sessionUser) {
      setToken(sessionToken)
      setCurrentUser(sessionUser)
      setIsAuthenticated(true)
    }
  }, [])

  const handleSignIn = (newToken: string, email: string) => {
    setToken(newToken)
    setCurrentUser(email)
    setIsAuthenticated(true)
    localStorage.setItem('auth_token', newToken)
    localStorage.setItem('current_user', email)
  }

  const handleSignUp = (newToken: string, email: string) => {
    setToken(newToken)
    setCurrentUser(email)
    setIsAuthenticated(true)
    localStorage.setItem('auth_token', newToken)
    localStorage.setItem('current_user', email)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setToken(null)
    setIsAuthenticated(false)
    setIsSignUp(false)
    localStorage.removeItem('auth_token')
    localStorage.removeItem('current_user')
  }

  if (!isAuthenticated) {
    if (isSignUp) {
      return (
        <SignUp
          onSignUp={handleSignUp}
          onToggle={() => setIsSignUp(false)}
        />
      )
    } else {
      return (
        <SignIn
          onSignIn={handleSignIn}
          onToggle={() => setIsSignUp(true)}
        />
      )
    }
  }

  return (
    <TodoApp
      userEmail={currentUser!}
      token={token!}
      onLogout={handleLogout}
    />
  )
}

export default App
