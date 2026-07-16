import React from "react";
import "../CSS/Textbox.css";
function Textbox({ type,value, placeholder, change,click }) {
  return (
    <>
      <div className="forminput">
        <input type={type} placeholder={placeholder} onChange={change} onClick={click} />
      </div>
    </>
  );
}

export default Textbox;
