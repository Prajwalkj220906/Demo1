import React, { useState } from 'react'

const Calculater = () => {
    const [input,setInput]=useState('')

    function Calculate(e)
    {
        let temp=e.target.innerText;
        if(temp=="=")
        {
            setInput(eval(input))
        }
        else if(temp == "AC")
        {
            setInput("")
        }
        else if(temp == "DEL")
        {
            setInput(input.slice(0,input.length-1))
        }
        else
        {
            setInput(input+temp)
        }
        
    }

  return (
    <div className=' bg-amber-700 grid sm:grid-cols-4 sm:grid-rows-6 h-screen gap-3'>

        <div className='bg-cyan-400 col-span-3 ml-150 h-30 text-6xl'>{input}</div>
        
        <div className='bg-rose-500 col-span-2 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>AC</div>
        <div className='bg-rose-500 col-span-2 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>DEL</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>1</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>2</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>3</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>+</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>4</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>5</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>6</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>-</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>7</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>8</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>9</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>/</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>0</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>%</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>.</div>
        <div className='bg-amber-300 border-2 text-5xl flex items-center justify-center'onClick={Calculate}>=</div>


    </div>
  )
}

export default Calculater
