import React, { useState } from 'react'
import axios from 'axios'

export default function App(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [token,setToken]=useState('')
  const [me, setMe] = useState<any>(null)
  async function register(){
    try{
      const res = await axios.post('/auth/register', {email, password})
      alert('Registered: ' + res.data.email)
    }catch(e:any){ alert(e.response?.data?.detail || e.message) }
  }
  async function login(){
    try{
      const form = new URLSearchParams()
      form.append('username', email)
      form.append('password', password)
      const res = await axios.post('/auth/login', form)
      setToken(res.data.access_token)
      localStorage.setItem('token', res.data.access_token)
      alert('Logged in')
    }catch(e:any){ alert(e.response?.data?.detail || e.message) }
  }
  async function whoami(){
    try{
      const tok = token || localStorage.getItem('token')
      const res = await axios.get('/auth/me', { headers: { Authorization: 'Bearer ' + tok } })
      setMe(res.data)
    }catch(e:any){ alert(e.response?.data?.detail || e.message) }
  }
  return (<div style={{padding:20}}>
    <h1>Fullstack Demo</h1>
    <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
    <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
    <button onClick={register}>Register</button>
    <button onClick={login}>Login</button>
    <button onClick={whoami}>Who am I?</button>
    <pre>{JSON.stringify(me, null, 2)}</pre>
  </div>)
}
