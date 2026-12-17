import React, { useEffect } from 'react'

function Navbae({name}) {

  useEffect(() => {
  
    alert('this is first render')
  
  },)

  useEffect(() => {
    alert('umbounded effect')  
  return ()=>{
    alert('this is cleanup function')}
  },[])

    
    return (
    <div>
I am {name} that perosn
    </div>
  )
}

export default Navbae