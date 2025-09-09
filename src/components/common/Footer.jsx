// src/components/common/Footer.jsx
import React from 'react'

import { Typography } from "@mui/material";

const FooterComponent = () => {
    const brand = process.env.REACT_APP_FOOTER_BRAND;
    return (
        <div>
            <footer className='footer'>
                <Typography textAlign="center" variant="subtitle1" >{brand} | Subdirección de Calidad</Typography>
            </footer>
        </div>
    )
}

export default FooterComponent