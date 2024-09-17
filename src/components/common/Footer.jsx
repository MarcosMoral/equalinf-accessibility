import React from 'react'

import { Typography } from "@mui/material";

const FooterComponent = () => {
    return (
        <div>
            <footer className='footer'>
                <Typography color='#FFFFFF'>eQualINF Dev | All Right Reserved &copy; {new Date().getFullYear()} </Typography>
            </footer>
        </div>
    )
}

export default FooterComponent