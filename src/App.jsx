import React from 'react'
import Country from './Country'
import Section1 from './Section1'
import Section2 from './Section2'
import Section3 from './Section3'
import Pro from './Pro'
import Proj1 from './Proj1'
import Calculater from './Calculater'
import Tdlist from './Tdlist'
import Tdlist1 from './Tdlist1'

import Home from './Home'
import Login from './Login'
import { BrowserRouter, Routes, Route } from "react-router";
import Promises from './Promises'



const App = () => {
  return (
    <div>
      {/* <Country/> */}
      {/* <Section1/>
      <Section2/>
      <Section3/> */}
      {/* <Proj1/> */}
      {/* <Calculater/> */}
      {/* <Tdlist/> */}
        {/* <BrowserRouter>
       
            <Routes>
               <Route path="/" element={<Home/>} />
               <Route path='/Login' elements={<Login/>}/>
            </Routes>
           */}
        
        {/* </BrowserRouter> */}
          <Promises/>
        
      </div>
  )
}

export default App
