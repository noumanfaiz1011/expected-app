import React from 'react'

const Hero = () => {
  return (
    <main className='hero-content'>
        <div className='hero-section'>
            <h1>Your Feet Deserve The Best </h1>
            <p>Your Feet Deserve The Best And We!R Here To Help 
                You With Our Shoes.<br></br>Your Feet Deserve The Best And We!R Here To Help 
                You With Our Shoes.
            </p>
              </div>
              <div className='hero-btn'>
                <button>Shop Now</button>
                <button className='secondary-btn'>Category</button>
              </div>
              <div className='shopping'>
                <p>Also Available On</p>
              </div>
              <div className='brand-icon'>
                <img src='/images/A-image.jpg' alt=''></img>
                 <img src='/images/facebook-image.jpg' alt='image.png'></img>
              </div>
         <div className='hero-image'>
             <img src='/images/shoe image.jpg' alt='image.png'></img>
         </div>
    </main>
  )
}

export default Hero