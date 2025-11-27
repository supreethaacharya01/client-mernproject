import React , {useEffect, useState} from 'react';
import Cards from './Cards';
import axios from "axios";
import Grid from "@mui/material/Grid";


export default function Shop() {
    const [products, setProducts]=useState([]);

    useEffect(()=>{
        axios.get("http://localhost:7000/api/product/Getproduct")
        
        .then((res) => {
      console.log("Products:", res.data);
      setProducts(res.data.getproduct || res.data || []);
    })
    .catch((err) => console.log(err));
    },[]);

  return (
    <div style={{ padding: 30 }}>
      <Grid container spacing={2}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
            <Cards product={product} />
          </Grid>
        ))}
      </Grid>
    </div>
  )
}
