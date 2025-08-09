import React, { useEffect, useState } from 'react'

const Promises = () => {

    const [pro,Project]=useState([])
    function fetchApi()
    {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response =>{return response.json()})
        .then(json => Project(json))
        .catch(console.log())
    }
    useEffect(()=>{
        fetchApi()
    })
  return <>
    {
        pro.map(e=>{
            return<>
                <div className='h-100 w-150 bg-amber-400 flex'>
                            <div className='h-auto'>User Id : {e.userId}</div>
                            <div className='h-auto'>Id : {e.id}</div>
                            <div className='h-auto'>Title : {e.title}</div>
                            <div className='h-auto'>Body : {e.body}</div>
 
                        </div>
            
            </>
        })
    }
  </>
}

export default Promises
