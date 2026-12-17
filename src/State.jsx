import React from 'react'

function State() {
    const [name,setname] = React.useState('')
    const [dursarname,setdursar] = React.useState('')


    function handlechage(){
        setdursar(name)
    }
    
  return (
    <div>
        <h1 className='bg-blue-400'>My name is</h1>
        <input type="text" value={name} onChange={(e)=>setname(e.target.value)} />
        <button onClick={handlechage}>Change</button>
        {dursarname}
    </div>
  )
}

export default State