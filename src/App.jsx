import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { UserProvider } from "./context/userContext.jsx";




function App() {
  const { name} = useContext(UserProvider);
  const { age} = useContext(UserProvider);
  const { hobby} = useContext(UserProvider);
  return (
    <div>
      <h1>Welcome, {name}!</h1>
      <p>You are {age} years old.</p>
      <p>Your hobby is {hobby}.</p>
    </div>
  )
}

export default App

