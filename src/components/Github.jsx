import axios from 'axios'
import React, { useState } from 'react'

const Github = () => {
    const [username,setUsername]=useState("")
    const [profile,setProfile]=useState("")
    const [repo,setRepo]=useState([])
    const showprofile=()=>{
        axios.get(`https://api.github.com/users/${username}`)
            .then((res)=>{setProfile(res.data)
                return axios.get(res.data.repos_url)})
                .then((res)=>setRepo(res.data))
            .catch (()=>alert("user not found" ));
            
    };
  return (
    <div><h1>Github profile</h1>
    <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)}></input>
    <button onClick={showprofile}>search</button>
    {profile.login && (
        <div>
            <h2>{profile.login}</h2>
            <img src={profile.avatar_url}></img>
            <p>{profile.bio}</p>
        </div>
    )}
    {repo.length>0 && (<div>
        <h2>repo</h2>
        <ul>{repo.map((r)=>(<li key={r.id}><a href ={r.html_url} target="_blank" rel="noref">{r.name}</a></li>))}</ul>
    </div>)}
    </div>
    
  )
}

export default Github