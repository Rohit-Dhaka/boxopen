import React, { useState } from 'react'

const Openbox = () => {
    const [ open ,setOpen] = useState(false)
  return (
    <section className=' mainbox'>

    <div>Openbox</div>
    <button onClick={()=> setOpen(true)}>Open Box</button>
    {open && <div className='openbox'>
        this is a box

        <button onClick={()=> setOpen(false)}> close </button>
        </div>}
    </section>
  )
}

export default Openbox