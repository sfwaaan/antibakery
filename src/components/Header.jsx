import React from 'react'

const Header = () => {
  return (
    <header>
        <nav className='container-x flex justify-between item-center py-4 '>
           <h3 className='font-script text-5xl text-primary'>Anti</h3>
           <div className='flex gap-6'>
            <a className='font-medium hover:text-primary' href="#">Home</a>
            <a className='font-medium hover:text-primary' href="#">Menu</a>
            <a className='font-medium hover:text-primary' href="#">About</a>
            <a className='font-medium hover:text-primary' href="#">Contact</a>
           </div>
           
            <button className='rounded-full bg-primary px-6 py-2 text-white text-sm font-semibold hover:bg-primary-dark'>Log in</button>
        </nav>

        <section className=''>
          <div>
            <h3 className='font-normal'>baked with</h3>
            <h1>Love,</h1>
            <h3>Made for </h3>
            <h1>You!</h1>
            <p>Every bite is a perfect blend of fresh<br/>ingredirnts and pure happiness.</p>
            <div>
              <button>Order Now</button>
              <button>Our Menu</button>
            </div>
          </div>
          <div>
            <img src="https://antibakery.vercel.app/_next/image?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FShijastk%2Fant-bakary%40main%2Fpublic%2Fimages%2Fhero-cake.jpg&w=1080&q=75" alt="" />
          </div>
        </section>
    </header>
  )
}

export default Header