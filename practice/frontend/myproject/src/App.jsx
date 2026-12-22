
import { useEffect } from 'react'
import './App.css'

import Authloginpg from './components/Authloginpg'
function App() {

  // const api = 'http://localhost:3000/about'

  // async function callingapi() {
  //   try {
  //     const apikey = await fetch(api)
  //   const data = await apikey.json()
  //   console.log("here my api", data)
      
  //   } catch (error) {
  //     console.log(error)
  //   }
  // }

  // useEffect(() => {
  //   callingapi()
  // }, [])

  return (
    <>
     hello
     <Authloginpg/>
    </>
  )
}

export default App
