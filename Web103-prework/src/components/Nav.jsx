import { useState } from 'react'
import { useRoutes, Link } from 'react-router'
import mntnimg from '../images/mntn.jpg'
import fireImage from '../images/fireflies.jpg'
import "../css/btn.css"
// import '@picocss/pico/css/pico.min.css';


function Nav() {

  return (

    <div style={styles.pgLayout}>
        <div style={styles.titleLayout}>
            <Link to="/" style={{textDecoration:'none'}}>
                <h1 style={styles.title}>Creatorverse</h1>
            </Link>
        </div>
        <div style={styles.btnLayout}>
            {/* <Link to="/creators" style={styles.creatorsBtn}>all creators</Link> */}
            {/* <Link to="/addcreator" style={styles.creatorsBtn}>add creator</Link> */}
            <Link to="/creators" className="btn">all creators</Link>
            <Link to="/addcreator" className="btn">add creator</Link>
        </div>

    </div>

  )
}

export default Nav 

const styles = {
    titleLayout:{
        backgroundColor:'rgba(255,255,255,0.2)',
        borderRadius:'6px',
        width:'90%',
        margin:'0 auto',
    },
    title:{
        color:'#0b2545',
        textShadow: 
            `1px 1px 0 white,
           -1px -1px 0 white,
           -1px 1px 0 white,
            1px -1px 0 white`,
       fontWeight:'bold',
       fontSize:'80px',
    },
    pgLayout: {
        textAlign: 'center',
        // marginTop: '40px', 
        border: 'solid black',
        // backgroundImage: `url(${mntnImg})`,
        backgroundImage: `url(${fireImage})`,
        backgroundSize: 'cover',
        minHeight: '50vh',
    }, 
    creatorsBtn:{
        backgroundColor:'#0b2545',
        border: 'solid #8da9c4',
        padding: '9px',
        margin: '10px', 
        color: 'white',
        borderRadius: '4px',
        fontWeight: '500',
        fontSize: '20px',
        // boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)', 
        textDecoration: 'none',
    },
    btnLayout:{
        marginTop:'30px',
    }
}
