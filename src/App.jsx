import React, { useState } from 'react'

const App = () => {

  const [title, SetTitle] = useState("");
  const [details, SetDetails] = useState("");

function Formhandler(e){
  e.preventDefault()
  console.log(title);
  console.log(details);
  
  SetTitle(" ")
  SetDetails(" ")
  
}

  return (
    <div className='bg-[rgba(0,0,0,0.97)] h-screen p-[10px]'>
      <form onSubmit={(e)=>{
        Formhandler(e)
      }} className='flex flex-col gap-5 text-[#fff]'>
        <input className='w-1/3 bg-[#1b1b1b] h-10 px-5 border-[#35239b] border-2 rounded-sm'
         type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e)=>{
            SetTitle(e.target.value)

          }}   
          />
        <input className='w-1/3 bg-[#1b1b1b] border-[#35239b] border-2 h-20 px-5 pt-0 pt-0 pb-5 rounded-sm'
         type="text"
          placeholder="Write Details" 
          value={details}
          onChange={(e)=>{
            SetDetails(e.target.value)

          }}
          />
          <button className='py-4 rounded-sm bg-[#35239b] active:scale-95 w-1/3'>Add Notes</button>
      </form>
    </div>
  )
}

export default App
