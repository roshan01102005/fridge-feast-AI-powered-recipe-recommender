import { useState } from 'react';
import { Toaster } from 'sonner';
import Home from '@/pages/Index';

function App() {
    return (
        <>
            <Home />
            <Toaster position="bottom-right" richColors />
        </>
    );
}

export default App;
