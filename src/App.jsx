import reactLogo from './assets/reactLogo.png'
import webDev from './assets/webDev.png'
import Image from './components/Image'
import './App.css'
import Button from './components/Button'

function App() {
  return (
    <>
      <section id="center">
        <Button testo="Sono il primo button" />
        <Image src={reactLogo} alt="React logo" testo="Sono un button collegato alle immagini"/>
        
        <Image src={webDev} alt="Web Developer" testo="Sono un button collegato alle immagini"/>
        <Button testo="Sono un nuovo button, sto altrove" />
      </section>
    </>
  )
}

export default App
