
import { useEffect } from 'react'
import './App.css'
import { useState } from 'react'

function App() {

  const [form, setForm] = useState(
    {
      name : '', 
      email : '',
      password : '',
      city : '',
      age : '',
    }
  )

function handleOnChange(e) {
  setForm({...form, [e.target.value ]: e.target.value})
}

    const practicePostData = "https://jsonplaceholder.typicode.com/posts"

  async function postData(e) {
    e.preventDefault()
    try {

      const postingfetch = await fetch(practicePostData, {
        method: 'POST',
        headers : {
          'Content-Type' : "application/json"
        },
        body : JSON.stringify(form)
      }
      
    )

    const postDatadisplay = await postingfetch.json()
    console.log("display postind data", postDatadisplay)
      
    } catch (error) {
      console.log( "getting error",error)
      
    }
    
  }

  return (
    <>
  
     <div>
      <form onSubmit={postData}>
        <input type="text" id='name' onChange={handleOnChange} value={form.name} placeholder='name'/><br />
        <input type="password" id='password'  onChange={handleOnChange} value={form.password} placeholder='pass'/><br />
        <input type="text"  id='age' onChange={handleOnChange} value={form.age} placeholder='age'/><br />
        <input type="text" id='city' onChange={handleOnChange} value={form.city} placeholder='city'/><br />
        <input type="email" id='email'onChange={handleOnChange} value={form.email} placeholder='email'/><br />
        <button type='submit'> click</button>
      </form>

    </div>
    </>
  )
}

export default App
