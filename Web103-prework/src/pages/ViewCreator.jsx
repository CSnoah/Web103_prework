import { useState, useEffect } from 'react';
import { useRoutes, Link } from 'react-router'
import { useParams, useNavigate } from 'react-router';
import { supabase } from '../client.js';
import Nav from '../components/Nav.jsx';
import ytImage from '../images/youtube.png'

const ViewCreator = () => {

    // table row id is obtained from page creators.jsx and passed as a prop to component Creator.jsx 
    // in Creator.jsx the id is passed aa a url parameter to EditCreator
    let params = useParams();
    const navigate = useNavigate();
    const [isModalOpen, setModalOpen] = useState(false);

    const [creator, setCreator] = useState({
        id:0,
        name:"",
        url:"",
        description:"",
        imageURL:"",
    });

    const fetchCreator = async () => {
        const { data, error } = await supabase
            .from("Creators")
            .select("*")
            .eq("id", params.id)
            .single();
        setCreator(data);
    }

    const deleteCreator = async (id) => {
        const { data, error } = await supabase
            .from("Creators")
            .delete()
            .eq("id", id);
        navigate('/creators');
    }

    // triggers fetching and populating input fields with database table object
    useEffect(() => {
        fetchCreator()
    }, [params.id]);

    return (
        <div style={styles.profile}>
            <Nav></Nav>

            <div style={styles.innerProfile}>

                <div style={styles.profileImg}>
                    {creator.imageURL && (
                        <img style={styles.creatorImg} src={creator.imageURL} alt="creator image"/>
                    )}
                </div>
                <div style={styles.infoLayout}>
                    <h1>{creator.name}</h1>
                    <p>{creator.description}</p>
                    <div style={styles.logo}>
                        <a href={creator.url} target="_blank">
                            <img src={ytImage} style={styles.ytLogo} />
                        </a>
                        <span>@{creator.name}</span>
                    </div>
                </div>

            </div>

            {isModalOpen && (
                <div style={backdropStyle} >
                    <div style={modalStyle}>

                        <h1>WAIT</h1>
                        <p>Are you sure you want to delete {creator.name}</p>
                        <button style={styles.editBtn} onClick={() => setModalOpen(false)}>Cancle</button>
                        <button style={styles.delBtn} onClick={() => deleteCreator(creator.id)}>Delete</button>
                    </div>
                </div>

            )}
        
            <div style={styles.btnLayout}>
                <Link to={`/editCreator/${creator.id}`} style={styles.editBtn}>Edit</Link>
                <button style={styles.delBtn} onClick={() => setModalOpen(true)}>Delete</button>
            </div>

        </div>  
    );
};

export default ViewCreator;

const backdropStyle = {
    position: "fixed",
    top:200, left: 0, right: 0, bottom: 0,
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    background: "rgba(0, 0, 0, 0.9)",
    borderRadius:'6px',
    width:'80%',
    height:'50%',
    margin:'0 auto',
}

const modalStyle={
    width:"80%",
    height:"50%",
    textAlign:'center', 
}

const styles = {
    profile:{
        display:'flex',
        flexDirection:'column',
        justifyContent:'space-between',
        minHeight:'100vh',
        // height:'100vh',
        gap:'10px',
        // border:'solid black',
        backgroundColor: "#33415c",
        color:'white',
    },
    innerProfile:{
        display:'flex',
        gap:'10px',
        // border:'solid black',
        padding:'15px',
    },
    profileImg:{
        border:'solid #00a8e8 1px',
        borderRadius:'6px',
        width:'30%',
    },
    creatorImg:{
        width:'100%',
        height:'100%',
    },
    logo:{
        display:'flex',
        gap:'4px',
        margin:'10px',
        // border:'solid black',
    },
    ytLogo:{
        width:'20px',
        height:'20px',
    },
    btnLayout:{
        display:'flex',
        justifyContent:'center',
        // border:'solid black',
        // marginTop:'auto',
    },
    editBtn:{
        backgroundColor:'#8da9c4',
        border: 'solid white',
        borderWidth:'1px',
        padding: '9px',
        margin: '10px', 
        color: 'white',
        borderRadius: '1px',
        fontWeight: '500',
        fontSize: '20px',
        textDecoration: 'none',
    },
    delBtn:{
        backgroundColor:'#ff3b30',
        border: 'solid white',
        borderWidth:'1px',
        padding: '9px',
        margin: '10px', 
        color: 'white',
        borderRadius: '1px',
        fontWeight: '500',
        fontSize: '20px',
        cursor: 'pointer',
        textDecoration: 'none',
    },

};
