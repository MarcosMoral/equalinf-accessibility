// src/components/common/Footer.jsx
import React from 'react'

import { Typography, Box, Button } from "@mui/material";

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
                textAlign="center"
                sx={{ flex: 1, alignItems: "center", justifyContent: "space-between" }}
            >
                {brand} | Subdirección de Calidad
            </Typography>

            {/* Botón a la derecha */}
            <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
                <Button
                    variant="text"
                    size="small"
                    sx={{ mr: 2, textTransform: "none" }}
                    href="/authorship"
                >
                    Autoría
                </Button>
            </Box>
        </Box>
    );
}

export default FooterComponent