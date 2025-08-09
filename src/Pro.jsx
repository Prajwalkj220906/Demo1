import React, { useState } from 'react'
import { GrAd } from "react-icons/gr";
import { GrAccessibility } from "react-icons/gr";
import { GrAndroid } from "react-icons/gr";
import { GrBasket } from "react-icons/gr";
import { GrDocumentDownload } from "react-icons/gr";
import { GrFormTrash } from "react-icons/gr";
import { GrGoogle } from "react-icons/gr";
import { GrGift } from "react-icons/gr";


const Section1 = () => {


    const[count,set]=useState(26)
    const[count1,set1]=useState(2)
    const[count2,set2]=useState(4)
    const[count3,set3]=useState(6)

    function increment(){
        set(count+1)
        set1(count1+1)
        set2(count2+1)
        set3(count3+1)
    }
    function decrement(){
        set(count-1)
        set1(count1-1)
        set2(count2-1)
        set3(count3-1)
    }
    return (
        <div className='bg-amber-300 flex flex-col content  h-200'>
            <div className='h-20 w-475 bg-amber-100 flex justify-between'>
                <div className='text-6xl'>Davangere Network</div>
                <div className='flex flex-row gap-12 pt-3.5 mr-20'><GrFormTrash size={50} />
                    <GrGoogle size={50} />
                    <GrGift size={50} />
                   <h1 className='cursor-pointer text-6xl mb-5 border-2 h-15'onClick={increment}>+</h1> 
                   <h1 className='cursor-pointer text-6xl mb-5 border-2 h-15'onClick={decrement}>-</h1>
                </div>

            </div>
            <div className='h-200 w-screen flex flex-row items-center gap-10'>
                <div>
                    <div className='border-2 rounded-2xl w-25 h-25 justify-items-center content-center' ><GrAd size={85} /></div>
                    <div className='border-2 rounded-2xl w-25 h-25 justify-items-center content-center'><GrAccessibility size={50} /></div>
                    <div className='border-2 rounded-2xl w-25 h-25 justify-items-center content-center'><GrAndroid size={50} /></div>
                    <div className='border-2 rounded-2xl w-25 h-25 justify-items-center content-center'><GrBasket size={50} /></div>
                    <div className='border-2 rounded-2xl w-25 h-25 justify-items-center content-center'><GrDocumentDownload size={50} /></div>

                </div>

                <div className='bg-green-500 h-[350px] border-4 w-[350px] text-5xl flex flex-col gap-2.5 pl-[70px]'>
                    <h1>Members Consite</h1>
                    <p className='text-5xl mt-20 ml-10 gap-4'>{count}</p> 
                </div> 
                <div className='bg-green-500 h-[350px] border-4 w-[350px] text-5xl flex flex-col gap-2.5 pl-[70px]'>
                    <h1>Unpaid Invoices</h1>
                    <p className='text-5xl mt-20 ml-10 gap-4'>{count1}</p></div>
                <div className='bg-green-500 h-[350px] border-4 w-[350px] text-5xl flex flex-col gap-2.5 pl-[70px]'>
                    <h1>Unread Messages</h1>
                    <p className='text-5xl mt-20 ml-10 gap-4'>{count2}</p></div>         
                <div className='bg-green-500 h-[350px] border-4 w-[350px] text-5xl flex flex-col gap-2.5 pl-[70px]'>
                    <h1>Your Tickets</h1>
                    <p className='text-5xl mt-32 ml-10 gap-4'>{count3}</p>
                    </div>

                

            </div>

           



        </div>
    )
}

export default Section1



