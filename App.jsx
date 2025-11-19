import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header';
import Footer from './Footer';
import Button from './Button';

function App() {
    return (
      <>
    <Header />
    <Button text="Click Me"/>
    <Footer />
    </>
  );
}

export default App;
