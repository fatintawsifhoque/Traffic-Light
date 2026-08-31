import { useState,useEffect } from 'react'


function App() {
  const [light, setLight] = useState('red')
  const update = () => {
  setLight((currentLight) => {
    if (currentLight === 'red') {
      return 'yellow'
    }
    else if (currentLight === 'yellow') {
      return 'green'
    }
    else {
      return 'red'
    }
  })
}

useEffect(() => {
  const interval = setInterval(update, 5000)

  return () => {
    clearInterval(interval)
  }
}, [])


  
  return (
    <>
      <section className="h-[95vh] w-screen bg-blue-950 flex items-center justify-center">
    <div className="h-60 w-20 rounded-full bg-gray-400 border-4 border-white flex flex-col items-center justify-evenly">
          <div className={`h-15 w-15 rounded-full ${light == 'red' ? 'bg-red-500 shadow-[0_0_25px_10px_rgba(239,68,68,0.7)]' : 'bg-red-900'}`}></div>
          <div className={`h-15 w-15 rounded-full ${light == 'yellow' ? 'bg-yellow-200 shadow-[0_0_25px_10px_rgba(250,204,21,0.7)]' : 'bg-yellow-950'}`}></div>
          <div className={`h-15 w-15 rounded-full ${light == 'green' ? 'bg-green-500 shadow-[0_0_25px_10px_rgba(34,197,94,0.7)]' : 'bg-green-950 '}`}></div>
    </div>
  </section>

  <section
    className="h-[5vh] w-screen bg-white flex items-center justify-center gap-1 border-t border-gray-100"
  >
    <p className="text-gray-500 text-sm">
      Developed by
    </p>

    <a
      href="https://github.com/fatintawsifhoque"
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm font-bold text-cyan-600 hover:text-cyan-800 hover:underline transition"
    >
      Fatin Tawsif Hoque
    </a>
  </section>
    </>
  )
}

export default App
