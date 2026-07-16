import React from 'react'
import  '../CSS/Button.css';
function Button(props) {
  return (
    <div>
     <button className="button"onClick={()=>props.fun()}>{props.name}</button>
    </div>
  )
}

export default Button