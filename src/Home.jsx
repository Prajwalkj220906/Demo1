import React from 'react'
import {Link} from 'react-router'
const Home = () => {
  return (
    <div>
      <div>HomePage</div> 
       <div className='flex gap-[30px]'>
        <Link to = '/Login'>

            <button ClassName ='border-4 rounded-3xl'>Sig In</button>
        
        </Link>

        
       </div>
       

    </div>
    
  )
}

export default Home
