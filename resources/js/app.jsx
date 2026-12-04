import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import PasswordTester from './pages/PasswordTester';
import '../css/app.css';

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/uji-password" element={<PasswordTester />} />
            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);