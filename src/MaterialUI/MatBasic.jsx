import React from 'react'
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";





const MatBasic = () => {
  return (
    <div>
     
       <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          My App
        </Typography>
        <Button color="inherit">Home</Button>
<Button color="inherit">About</Button>
<Button color="inherit">Contact</Button>


        <Button color="inherit">Login</Button>
      </Toolbar>
    </AppBar>









     <Button variant="contained" color="primary">Primary</Button>
     <Button variant="outlined" color="error">Delete</Button>


      <Typography variant="h3">
        Welcome to Material UI
      </Typography>

      <Typography variant="body1">
        This is normal paragraph text.
      </Typography>


        <Typography variant="h1">Big</Typography>
       <Typography variant="h4">Medium</Typography>
       <Typography variant="body2">Small</Typography>


    <Typography fontWeight="bold" color={"brown"} align='center'>
     Hello
    </Typography>


     <TextField label="Outlined" variant="outlined" />
<TextField label="Filled" variant="filled" />
<TextField label="Standard" variant="standard" />



<TextField label="Email"
 />
<TextField label="Password" type="password" />
<Button variant="contained">Login</Button>

    
    </div>
  )
}

export default MatBasic