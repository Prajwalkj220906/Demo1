import React from 'react'
import { GrGamepad } from "react-icons/gr";
import { GrDocumentImage } from "react-icons/gr";
import { GrDribbble } from "react-icons/gr";

const Section3 = () => {
  return (
    
    <div className='h-screen flex bg-gray-500 flex-row gap-4 items-center justify-center'>

        <div className='h-[40rem] w-[30rem] flex flex-col'>
            <div className='text-5xl mt-2.5 text-amber-50'>We Turn Ideas Into Works Of Art
              <p className='mt-15 text-4xl text-black'>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Mollitia suscipit, explicabo dolores nemo at in delenit
              Officiis quo eum doloribus delectus vitae beataeLorem ipsum dolor, sit amet consectetur adipisicing elit.
              Mollitia suscipit,. explicabo dolores nemo at in delenit
              Officiis quo eum doloribus delectus.</p>
           </div>

        </div>

        <div className='h-[40rem] w-[30rem] '>

            <div className='ml-50 mt-20 text-4xl'><GrGamepad size={100}/>Architecture</div>
            <div className='ml-50 mt-10 text-4xl'><GrDocumentImage size={100} />Interiors</div>
            <div className='ml-50 mt-10 text-4xl'><GrDribbble size={100}/>Planning</div>

        </div>

        <div className='h-[40rem]  w-[40rem] bg-[url(Concerthall.png)] bg-no-repeat'></div>
       
    
       
   </div>
     
      
  )
}

export default Section3
