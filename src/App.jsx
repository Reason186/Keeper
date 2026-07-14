import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Note from './components/Note'
import CreateArea from './components/CreateArea'

function App() {
  const [notes, setNotes] = useState([]);

  function addToLocal() {
    localStorage.setItem('localNotes', JSON.stringify(notes));
  }

  return (
    <div>
      <Header />
      <CreateArea onAdd={setNotes} storeNotes={addToLocal}/>
      {notes.map((elem, index) => {
        return <Note key={index} id={index} title={elem.title} content={elem.content} onDelete={setNotes}/>
      })}
      <Footer />
    </div>
  );
}

export default App