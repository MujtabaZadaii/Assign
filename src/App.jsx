import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

function App() {
  const [language, setLanguage] = useState('en'); // 'en' or 'ur'

  return (
    <div className="App">
      <Navbar language={language} setLanguage={setLanguage} />
      <Hero language={language} />
    </div>
  );
}

export default App;
