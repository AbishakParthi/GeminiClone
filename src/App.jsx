// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import { Main } from "./geminicomponents/Main/Main";
import { Sidebar } from "./geminicomponents/Main/Sidebar/Sidebar";
import { ContextProvider } from "./context/Context";

function App() {

  return (
    <>
    <ContextProvider>
      <Sidebar/>
      <Main/>
    </ContextProvider>
    </>
  )
}

export default App
