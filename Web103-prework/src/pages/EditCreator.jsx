import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { supabase } from '../client.js';
import Nav from '../components/Nav.jsx';

const EditCreator = () => {

    // table row id is obtained from page creators.jsx and passed as a prop to component Creator.jsx 
    // in Creator.jsx the id is passed aa a url parameter to EditCreator
    let params = useParams();

    const navigate = useNavigate();

    const [isModalOpen, setModalOpen] = useState(false);

    const [creator, setCreator] = useState({
        name:"",
        url:"",
        description:"",
        imageURL:"",
        type:"",
    });

    const fetchCreator = async () => {
        const { data, error } = await supabase
            .from("Creators")
            .select()
            .eq("id", params.id)
            .single();

        setCreator(data);
    }

    // triggers fetching and populating input fields with database table object
    useEffect(() => {
        fetchCreator()
    }, [params.id]);


    // specifically handles changes in the input fields by user and updates the object accordingly
    const handleInput = (event) => {
        const {name, value} = event.target;

        setCreator({
            ...creator, [name]: value
        });
    };

    const updateCreator= async (event) => {

        event.preventDefault();

        await supabase
        .from('Creators')
        .update({
            name: creator.name,
            url: creator.url,
            description: creator.description,
            imageURL: creator.imageURL,
            type: creator.type,
        })
        .eq("id", params.id)
        .select();

        navigate('/creators');
    };

    const deleteCreator = async (id) => {
        const { data, error } = await supabase
            .from("Creators")
            .delete()
            .eq("id", id);
        navigate('/creators');
    }

    return (
        <div>
            <Nav></Nav>
            <div style={styles.formLayout} >
                <div style={{margin:'0 auto', textAlign:'center'}}>
                    <h1>Edit Creator</h1>
                </div>

                <form onSubmit={updateCreator}>

                    <div style={styles.formBlock}>
            
                        <div>
                            <label htmlFor="text">Name: </label>
                            <input type="text" name="name" value={creator.name} onChange={handleInput} /> 
                        </div><br/><br/>

                        <div>
                            <label htmlFor="text">Creator URL: </label>
                            <input type="text" name="url"value={creator.url} onChange={handleInput} /> 
                        </div><br/><br/>

                        <div>
                            <label htmlFor="text">Description: </label><br/>
                            <textarea name="description" rows="4" style={{width:'90%'}} value={creator.description} onChange={handleInput} >Enter a description</textarea>
                        </div><br/><br/>

                        <div>
                            <label htmlFor="text">Creator Image: </label>
                            <input type="text" name="imageURL" value={creator.imageURL} onChange={handleInput} /> 
                        </div><br/><br/>

                        <div>
                            <label htmlFor="text">Creator type: </label>
                            <select name="type" value={creator.type} onChange={handleInput}>
                                <option value="">Choose</option>
                                <option value="youtube">youtube</option>
                                <option value="twitter">twitter</option>
                                <option value="instagram">instagram</option>
                            </select>
                        </div><br/><br/>

                        {isModalOpen && (
                            <div style={backdropStyle} >
                                <div style={modalStyle}>
                                    <h1>wait</h1>
                                    <p>are you sure you want to delete {creator.name}</p>
                                    <button type="button" style={styles.subBtn} onClick={() => setModalOpen(false)}>cancle</button>
                                    <button type="button" style={styles.delBtn} onClick={() => deleteCreator(creator.id)}>delete</button>
                                </div>
                            </div>
                        )}
                
                        {/* <button type="submit">Submit Edit</button> */}
                        <div style={styles.btnLayout}>
                            <button type="submit" style={styles.subBtn}>Submit Edit</button>
                            <button type="button" style={styles.delBtn} onClick={() => setModalOpen(true)}>Delete</button>
                        </div>

                    </div>
                </form>
            </div>

        </div>
    );

}

export default EditCreator;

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
    formLayout: {
        backgroundColor: "#33415c",
        color: 'white',
        padding: '50px',
        marginTop:'.4px',
        border: 'solid black',
    },
    formBlock: {
        display:'flex',
        flexDirection:'column',
        alignItems: 'left',
        border: 'solid black',
        width: '50%',
        borderRadius: '6px',
        padding: '10px',
        margin: '0 auto',
    },
    btnLayout:{
        display:'flex',
        justifyContent:'center',
    },
    subBtn:{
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
}
