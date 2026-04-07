// src/components/common/Footer.jsx
import React from 'react'
import { Link as RouterLink } from 'react-router-dom';

import { Typography, Box, Link } from "@mui/material";

const FooterComponent = () => {
    const brand = process.env.REACT_APP_FOOTER_BRAND;
    return (
        <Box
            component="footer"
            sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
            }}
        >
            {/* Sección izquierda vacía para balancear */}
            <Box sx={{ flex: 1 }} />

            {/* Texto centrado */}
            <Typography
                variant="subtitle1"
                component="p"
                textAlign="center"
                sx={{ flex: 1, alignItems: "center", justifyContent: "space-between" }}
            >
                {brand} | Subdirección de Calidad
            </Typography>

            {/* Enlace a la derecha */}
            <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
                <Link
                    component={RouterLink}
                    to="/authorship"
                    underline="always"
                    sx={{ mr: 2 }}
                >
                    Autoría
                </Link>
            </Box>
        </Box>
    );
}

export default FooterComponent