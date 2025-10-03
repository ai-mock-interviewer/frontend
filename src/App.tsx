import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Button } from './components/ui/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='flex flex-col items-center justify-center h-screen'>
        <Button onClick={() => setCount((count) => count + 1)}>Click me {count}</Button>
      </div>
    </>
  )
}

export default App
