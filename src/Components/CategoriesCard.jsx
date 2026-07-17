import React from 'react'
import "../CSS/CategoriesCard.css"
const CategoriesCard = ({name,image}) => {
  return (
    <>
    <div className='CategoriesCard'>
      <img src={image} alt=""/>
      <h1>{name}</h1>
    </div>
   
    </>
  )
}

export default CategoriesCard