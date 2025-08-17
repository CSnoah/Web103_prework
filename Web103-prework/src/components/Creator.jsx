import { supabase } from '../client.js'
import { Link } from 'react-router'
import infoBtn from '../images/info.png'
import editBtn from '../images/edit.png'
import youtubeImage from '../images/youtube.png'
import twitterImage from '../images/x.png'
import instagramImage from '../images/instagram.png'
import twitchImage from '../images/twitch.png'
import fireImage from '../images/fireFlies.jpg'

const imageMap = {
    youtube: youtubeImage,
    twitter: twitterImage,
    instagram: instagramImage,
    twitch: twitchImage,
}

const Creator = (props) => {

    const styles = {
        prtyBox: {
            flex: '1',
            flexShrink:'1',
            height:'91%',
            textAlign: 'left', 
            border: 'solid black',
            padding: ' 20px',
            borderRadius: '6px',
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0,0,0,2)), url(${props.imageURL})`,
            backgroundSize:'cover',
            backgroundRepeat:'no-repeat',
            backgroundPosition:'center',
            display:'flex',
            flexDirection:'column',
            justifyContent:'space-between',
        },
        topBox:{
            width:'99%',
            margin:'0 auto',
            textAlign:'center',
            display:'flex',
            justifyContent:'space-between',
            // border: 'solid black',
        },
        imgLayout:{
            width:'20px',
            height:'20px',
            marginRight:'5px',
            border: '.2px solid black',
            borderRadius:'5px',
            padding: '5px',
        },
        imgBox:{
            display:'flex',
            alignItems: 'center',
            jusfifyContent:'space-between',
            gap:'10px',
            padding:'10px',
            height:'40px',
            borderRadius:'6px',
            backgroundColor:'rgba(255,255,255,0.1)',
        },
        mapItem:{
            flex: '1 1 300px',
            margin: '0 auto',
            padding: "10px",
            borderRadius: '8px',
            backgroundColor: '#8da9c4',
        },
        nameStyle:{
          color: 'white',
          textShadow: 
            `1px 1px 0 black,
           -1px -1px 0 black,
           -1px 1px 0 black,
            1px -1px 0 black`,
          fontWeight:'bold',
        },
        descrStyle:{
            backdropFilter:'blur(10px)',
            background: `rgba(255, 255, 255, 0.2)`,
            borderRadius:'6px',
            padding:'10px',
            marginTop:'auto',
            color:'white',
        },
        infoBox:{
            // marginTop:'100px',
            display:"flex",
            flexDirection:'column',
            justifyContent:'space-between',
            gap:'50px',
            // border: 'solid black',
            marginBottom:'20px',
        },
        typeLink:{
            display:"flex",
            alignItems:'center',
            gap:'10px',
            color:'white',
        },
        typeImg:{
            backgroundColor:'rgba(255,255,255,0.1)',
            height:'60px',
            width:'60px',
            padding:'5px',
            borderRadius:'6px',
        },

    }

    return (

        <div style={styles.prtyBox}>
            <div style={styles.topBox}>
                <h1 style={styles.nameStyle}>{props.name}</h1>
                <div style={styles.imgBox}>
                    <Link to={`/viewCreator/${props.id}`}>
                        <img style={styles.imgLayout} src={infoBtn} />
                    </Link>
                    <Link to={`/editCreator/${props.id}`}>
                        <img style={styles.imgLayout} src={editBtn} />
                    </Link>
                </div>
            </div><br/><br/>
            <div style={styles.infoBox}>
                <div style={styles.typeLink}>
                    <a href={props.url} target="_blank">
                        <img style={styles.typeImg}src={imageMap[props.type]} />
                    </a>
                    <span>@{props.name}</span>
                </div>
                {/* <div>{props.url}</div> */}
                <div style={styles.descrStyle}>{props.description}</div>
            </div>
        </div>

    )
}

export default Creator;

