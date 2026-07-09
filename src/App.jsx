import React, { useState } from 'react'

const App = () => {

  const [title, SetTitle] = useState("");
  const [details, SetDetails] = useState("");

  const [task, SetTask]=useState([]);

function Formhandler(e){
  e.preventDefault()
  
  
  const  copyTask=[...task]

  copyTask.push({title,details})
  SetTask(copyTask)
  console.log(task);
  
  SetTitle(" ")
  SetDetails(" ")
}

const DeleteNote=((idx)=>{
console.log("note deleted");
const copyTask=[...task]
copyTask.splice(idx,1)
SetTask(copyTask)

})

  return (
    <div className='bg-[rgba(0,0,0,0.97)] h-screen p-[10px]'>
      <form onSubmit={(e)=>{
        Formhandler(e)
         }} className='flex flex-col gap-5 text-[#fff]'>

        <input className='w-1/3 bg-[#1b1b1b] h-10 px-5 border-[#35239b] border-2 rounded-sm'
         type="text"
          placeholder="Enter Notes Heading"
          required
          value={title}
          onChange={(e)=>{
            SetTitle(e.target.value)
          }}   
          />

        <input className='w-1/3 bg-[#1b1b1b] border-[#35239b] border-2 h-20 px-5 pt-0 pt-0 pb-5 rounded-sm'
         type="text"
          placeholder="Write Details" 
          value={details}
          required
          onChange={(e)=>{
            SetDetails(e.target.value)

          }}
          />
          <button className='py-4 rounded-sm bg-[#35239b] active:scale-95 w-1/3'>Add Notes</button>
      </form>


      <div  className='h-[70vh] overflow-y-auto mt-6 w-100% p-6 flex-wrap  flex gap-3 bg-[#4b4b4b]'>
        {task.map((elem,idx)=>{
          return <div>
            <div 
          style={
        {backgroundImage:
          "url('https://imgs.search.brave.com/b9nc5BMwJ963hopkarex8iyCPZDL5oVweOdhvT2icjI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjQv/NTg0LzQ2Mi9zbWFs/bC9ibGFuay1zcGFj/ZS13aGl0ZS1zdGlj/a3ktbm90ZS1wbmcu/cG5n')"
        }
      }
          key={idx} className='h-70  relative w-50 rounded-2xl  text-[#000] overflow-auto scrollbar-none flex flex-col shrink-0 p-3 bg-[#0e0d0d]'>
          <h1 className='mb-2 mt-10 text-2xl font-bold'>{elem.title}</h1>
          <p className='text-[#1a1919]'>{elem.details}</p>
          <button onClick={(idx)=>{
            DeleteNote(idx)
          }} className='bg-[#ff0000] rounded-sm active:scale-95 font-bold absolute bottom-1 left-1/2 -translate-x-1/2  px-10 cursor-pointer    '>Delete</button>
        </div>
          </div>
        })}
         
      </div>
    </div>
  )
}

export default App
