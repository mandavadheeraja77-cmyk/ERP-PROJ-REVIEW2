import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("token", "demo-token");
    nav("/dashboard");
  };

  return (
    <div style={{maxWidth:400, margin:"60px auto", padding:20}}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          style={{width:"100%", padding:8, marginBottom:8}}
        />

        <input 
          type="password" 
          placeholder="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          style={{width:"100%", padding:8, marginBottom:12}}
        />

        <button type="submit" style={{padding:8}}>Login</button>
      </form>
    </div>
  );
}
