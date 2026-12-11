import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import logo from '../assets/essenza-logo.svg';
import PersonIcon from '@mui/icons-material/Person';
import { Link, useNavigate } from 'react-router-dom';


export default function Header() {

const navigate=useNavigate()

  return (
     <Box sx={{ flexGrow: 1 }}>
      <AppBar elevation={0} position="static" sx={{backgroundColor:'#FAF7F2',color:'#6E655F',borderBottom:'1px solid #E6DDD3'}}>
        <Toolbar sx={{justifyContent:'space-between',py:1}}>
          <Link style={{ display: 'inline-flex', alignItems: 'center' }} to="/"><img  src={logo} alt="ESSENZA Logo" style={{width:'auto',height:30}} /></Link>
          <Box sx={{display:'flex',gap:3}}>
          <Button disableRipple onClick={()=>navigate('/')} sx={{textTransform:'none','&:hover':{color:'#1E1A18',backgroundColor:'transparent',textDecoration:'underline',textUnderlineOffset:'6px'}}} color="inherit">Home</Button>

         <a href="#about"><Button disableRipple sx={{textTransform:'none','&:hover':{color:'#1E1A18',backgroundColor:'transparent',textDecoration:'underline',textUnderlineOffset:'6px'}}} color="inherit">About</Button></a>

          <Button disableRipple onClick={()=>navigate('/checker')} sx={{textTransform:'none','&:hover':{color:'#1E1A18',backgroundColor:'transparent',textDecoration:'underline',textUnderlineOffset:'6px'}}} color="inherit">Ingredient Checker</Button>

          <a href="#story"><Button disableRipple sx={{textTransform:'none','&:hover':{color:'#1E1A18',backgroundColor:'transparent',textDecoration:'underline',textUnderlineOffset:'6px'}}} color="inherit"> Our Story</Button></a>

           <a href="#gallery"><Button disableRipple sx={{textTransform:'none','&:hover':{color:'#1E1A18',backgroundColor:'transparent',textDecoration:'underline',textUnderlineOffset:'6px'}}} color="inherit">Gallery</Button></a>

           <a href="#faq"><Button disableRipple  sx={{textTransform:'none','&:hover':{color:'#1E1A18',backgroundColor:'transparent',textDecoration:'underline',textUnderlineOffset:'6px'}}} color="inherit">FAQ</Button></a>
          </Box>
         <IconButton sx={{color:'#1E1A18'}} onClick={()=>navigate('/settings')}>
          {/* <PersonIcon/> */}
          </IconButton>
        </Toolbar>
      </AppBar>
    </Box>
  )
}
