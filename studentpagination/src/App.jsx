import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StudentPagination from './StudentPagination'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <StudentPagination/>
    </>
  )
}

export default App
