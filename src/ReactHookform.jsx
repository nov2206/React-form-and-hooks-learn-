import React from 'react'
import {useForm} from 'react-hook-form'
function ReactHookform() {
  
  const {register, handlesubmit} = useForm()

    return (
    <div>
<div>
    <form action="">
    <label htmlFor="first">Name:</label>
    <input id='first'  {...register('name')}/>
     </form>
</div>
    </div>
  )
}

export default ReactHookform