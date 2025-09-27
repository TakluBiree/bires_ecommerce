import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [count, setCount] = useState(0)

  const check =()=>{
   count+=1
   setCount(count)
  }
  const check1 =()=>{
   count+=-1
   setCount(count)
  }
  return (
    <>
      <div className='flex align-text-bottom justify-between' >
        <p>
         Count {count}
        </p>
        <div>
      <p>login</p>
      <p>back</p>
      <p>?</p>
     </div>
        <button onClick={check} className='bg-amber-500 text-4xl '  >Submit</button>
         <button onClick={check1} className='bg-amber-500 text-4xl '  >Submit1</button>
          <button onClick={check} className='bg-amber-500 text-8xl '  >Submit</button>
      </div>
      <footer className='mt-96'>
        <div className='flex align-text-bottom justify-between' >
        <button onClick={check} className='bg-amber-500 text-4xl '  >Submit</button>
         <button onClick={check} className='bg-amber-500 text-4xl '  >Submit</button>
          <button onClick={check} className='bg-amber-500 text-8xl '  >Submit</button>
      </div>
      </footer>
    </>
  )
}

export default App
