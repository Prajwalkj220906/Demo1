import React from 'react'

const Proj1 = () => {
  return (
    <div className='w-screen h-screen bg-emerald-600'>
       <div className='h-30 w-500 border-2 text-4xl bg-amber-400'>
          
          <h1 className='w-80 ml-190 mt-10'>Enter the Number</h1>
          <input type="text" className='bg-cyan-500 ml-270 mb-100'/>
          <button className=' bg-fuchsia-600 ml-220 mt-1'>Click Here</button>
           
          
       </div>
       <div>
         
        <table className=' text-5xl ml-250 mt-50 flex'>
            <tr className='border-2 *:p-6'>
                <th>Odd</th>
                <th>Even</th>
            </tr>
            <tr>

            </tr>
          </table>
            
       </div>


       

    </div>
  )
}

export default Proj1
