import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
const Protected = (Props) => {
    const navigate=useNavigate();
    const {Component}=Props
    useEffect(()=>{
        if(!localStorage.getItem("Email")){
        navigate("/login")
        }
    })
  return (
   <>
    <Component/>
   </>
  )
}

export default Protected