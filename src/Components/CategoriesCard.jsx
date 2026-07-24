import React from 'react'
import "../CSS/CategoriesCard.css"
import Skeleton from 'react-loading-skeleton'
const CategoriesCard = ({name,image,click}) => {
  return (
    <>
    <div className='CategoriesCard' onClick={click}>
      <img src={image} alt=""/>
      <h1 id='CategoriesCard__Name'>{ name || <Skeleton/>}</h1>
    </div>
    </>
  )
}

export default CategoriesCard