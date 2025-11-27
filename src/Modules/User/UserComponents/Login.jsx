import React from 'react'
import { useState } from 'react';
import { Box, Typography, TextField, Button, Link , Paper} from '@mui/material';
import axios from 'axios';
import Swal from 'sweetalert2'
import { UserContex } from '../../../ConstexProvider';
import { useContext } from 'react';

export default function Login() {
  const {host}=useContext(UserContex);

    const [login, setLogin]=useState({
        email:'',
        password:''
    });

    const handleChange=(e)=>{
    setLogin({...login, [e.target.name]:e.target.value})
    console.log({[e.target.name]:e.target.value})
}

const handleLogin = () => {
  axios.post(`${host}/api/user/Login`, login)
    .then((res) => {
      if (res.data.success) {
        localStorage.setItem("userToken", res.data.Token);
       Swal.fire({
  title: 'Success!!',
  text: 'You are logged in',
  icon: 'success',
  confirmButtonText: 'Cool'
})
            // ⭐ VERY IMPORTANT
      }else{
        alert("failed")
      }
    })
    .catch((error) => {
      console.log(error);
    });
};
console.log(host);

  return (
   <div>

       <Box style={{display:"flex" , justifyContent:"center", margin:"100px"}}>
        <Paper elevation={4} style={{width:"600px" ,padding:"20px"}}>
      
      <Typography variant="h5" textAlign="center" gutterBottom>
        LOGIN
      </Typography>

      <form >
        <TextField
          label="Email"
          name="email"
          type="email"
           onChange={handleChange} 
          
          
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Password"
          name="password"
          type="password"
         
           onChange={handleChange} 
          fullWidth
          margin="normal"
          required
        />

<Button
  type="button"
   // ✅ Use your defined login function here
  variant="contained"
  fullWidth
  sx={{ mt: 2, borderRadius: 2 }}
  onClick={handleLogin}
>
  Login
</Button>

        <Typography variant="body2" sx={{ mt: 2 }}>
          Don’t have an account?{' '}
          <Link href="/URegistration" underline="hover">
            Register
          </Link>
        </Typography>

      </form>
      </Paper>
     </Box>
    </div>
  )
}
