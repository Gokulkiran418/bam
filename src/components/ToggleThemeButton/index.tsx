import React, { useState } from 'react';
import { IconButton } from '@mui/material';
import { Brightness4, Brightness7, Mode } from '@mui/icons-material';
import useSoftUIStore from '@/store/softUIStore';

const ToggleThemeButton = () => {
    const { darkMode, setDarkMode } = useSoftUIStore();
    
    const toggleColorMode = () => {
        setDarkMode(!darkMode);
    };
    return (
        <IconButton onClick={toggleColorMode} color={darkMode ? "light": "default"  as any}>
            {darkMode  ? <Brightness7 /> : <Brightness4 />}
        </IconButton>
    );
};

export default ToggleThemeButton;