import { useState } from 'react'
import { useRoutes, Link } from 'react-router'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import free from '../images/free.png'
import cat from '../images/cat.png'
// import '@picocss/pico/css/pico.min.css';
// import Creator from "./components/Creator.jsx"

function App() {

  return (

    <div style={styles.body}>
        <Nav></Nav>
        <div style={styles.paragraph}>
            <p>
                The creatorverse is a place where individuals can share their favorite content creators!
            </p>
            <img src={cat} style={{height:"300px",}}/>
        </div>
        <Footer></Footer>
    </div>

  )
}

export default App

const styles = {
    body:{
        display:"flex",
        flexDirection:"column",
        minHeight:"100vh",
        gap:'5px',
        // backgroundColor:'#e0aaff',
    },
    paragraph:{
        padding:'10px',
        fontSize:'20px',
        backgroundColor:'#0b2545',
        color:'white',
        textAlign:'center',
        minHeight:"40vh",
    }
}

