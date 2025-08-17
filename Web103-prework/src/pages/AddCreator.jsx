import { useState } from 'react';
import { supabase } from '../client.js';
import Nav from '../components/Nav.jsx';

const AddCreator = () => {

    const [creator, setCreator] = useState({
        name:"",
        url:"",
        description:"",
        image:"",
        type:"",
    });


    const handleInput = (event) => {
        const {name, value} = event.target;

        setCreator({
            ...creator, [name]: value
        });
    };

    const createCreator = async (event) => {
        event.preventDefault();

        await supabase
        .from('Creators')
        .insert({
            name: creator.name,
            url: creator.url,
            description: creator.description,
            imageURL: creator.image,
            type: creator.type,
        })
        .select()

        setCreator({
        name:"",
        url:"",
        description:"",
        image:"",
        type:""});
    };

    return (
        <div>
            <Nav></Nav>
            <div style={styles.formLayout} >
                <div style={{margin:'0 auto', textAlign:'center'}}>
                    <h1>Add a Creator</h1>
                </div>

                <form onSubmit={createCreator}>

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
                            <input type="text" name="image" value={creator.image} onChange={handleInput} /> 
                        </div><br/><br/>

                        <div>
                            <label htmlFor="text">Creator type: </label>
                            <select name="type" value={creator.type} onChange={handleInput}>
                                <option value="">Choose</option>
                                <option value="youtube">youtube</option>
                                <option value="twitter">twitter</option>
                                <option value="instagram">instagram</option>
                                <option value="twitch">twitch</option>
                            </select>
                        </div><br/><br/>
                
                        <button type="submit" style={styles.subBtn}>Submit</button>
                    </div>
                </form>
            </div>

        </div>
    );

}

export default AddCreator;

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
}
