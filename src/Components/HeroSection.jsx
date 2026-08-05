import React from 'react'

function HeroSection() {
  return (
    <>
    <div className="HomePage__MainCard" id='HomePage__HeroSection'>
        <div class="HomePage__heroSection">
          <h1>100% Natural</h1>
          <p className="heroSection--p1">Fresh Smotthie and Summer juice</p>
          <p className="heroSection--p2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero,
            numquam!
          </p>
          <button className="heroSection__Btn">Shop Now</button>
        </div> 
        <div className="HomePage_OtherCards">  
         <div class="HomePage__Card--1">
          <h1>20% Off</h1>
           <div className="Card_someContent">
            <hr/>
            <p>Sale</p>
           </div>
          <p className="Card__paragraph">Fruits and vegtable</p>
          <button className="heroSection__Btn">Shop Now →</button>
        </div>
         <div class="HomePage__Card--2">
          <h1>15% Off</h1>
           <div className="card_someContent">
            <p className='Card2--p'>Sale</p>
           </div>
          <p className="Card__paragraph">Baked Products</p>
          <button className="heroSection__Btn">Shop Collection →</button>
        </div>
        </div>
        </div>
    </>
  )
}

export default HeroSection