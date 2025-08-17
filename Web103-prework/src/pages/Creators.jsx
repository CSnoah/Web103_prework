import { useState, useEffect } from 'react';
import Creator from "../components/creator.jsx";
import Nav from "../components/nav.jsx";
import { supabase } from '../client';

function Creators() {

    const [creators, setCreators] = useState([])

    const fetchCreators = async () => {
        const { data, error } = await supabase
            .from("Creators")
            .select()
            .order('id', {ascending: true});
        setCreators(data);
    }

    useEffect(() => {
        fetchCreators()
    }, []);

  return (
      <div style={styles.baseLayout}>
          <Nav></Nav>  
          <div style={styles.mapLayout}>
              {
                  creators.map(creator => (
                      <div style={styles.mapItem} key={creator.id}>
                          <Creator id={creator.id} name={creator.name} url={creator.url} description={creator.description} imageURL={creator.imageURL} type={creator.type}></Creator>
                      </div>
                  ))
              }               
          </div>
      </div>
  )
}

export default Creators 

const styles={
    baseLayout:{
        // backgroundColor: "#33415c",
        height: '100vh',
    },
    mapLayout:{
        display:'flex',
        flexWrap:'wrap',
        gap:'10px',
        padding: '10px',
    },
    mapItem:{
        flex: '1 1 500px',
        height:'500px',
        margin: '0 auto',
        // padding: "10px",
        borderRadius: '8px',
        backgroundColor: '#8da9c4',
    }
}
