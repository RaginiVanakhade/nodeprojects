
import React, { useState } from 'react'

const Authloginpg = () => {

  const [name, setName] = useState('')
  const [password, setPassword] = useState('')

  const loginendpoint = 'http://localhost:3000/login'

  async function handlelogin(e) {
    e.preventDefault()

    try {
      const loginfetch = await fetch(loginendpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          password: password
        })
      })

      const logindata = await loginfetch.json()

      console.log(logindata)
      console.log("work handle login")

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <h1>Login Page</h1>

      <form onSubmit={handlelogin}>

        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Submit Form</button>

      </form>
    </div>
  )
}

export default Authloginpg
