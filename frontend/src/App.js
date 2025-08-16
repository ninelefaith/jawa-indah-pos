import React, { useState } from 'react';
import Inventory from './components/Inventory';
import Sales from './components/Sales';
import Reports from './components/Reports';
import './App.css';

function App() {
    const [activeMenu, setActiveMenu] = useState('inventory');

    const renderContent = () => {
        switch (activeMenu) {
            case 'inventory':
                return <Inventory />;
            case 'sales':
                return <Sales />;
            case 'reports':
                return <Reports />;
            default:
                return <Inventory />;
        }
    };

    return (
        <div className="app">
            <header className="header">
                <h1>Jawa Indah POS</h1>
                <p>Aplikasi Penjualan Seragam Sekolah</p>
            </header>
            <nav className="navbar">
                <button onClick={() => setActiveMenu('inventory')} className={activeMenu === 'inventory' ? 'active' : ''}>Inventori</button>
                <button onClick={() => setActiveMenu('sales')} className={activeMenu === 'sales' ? 'active' : ''}>Penjualan</button>
                <button onClick={() => setActiveMenu('reports')} className={activeMenu === 'reports' ? 'active' : ''}>Laporan</button>
            </nav>
            <main className="main-content">
                {renderContent()}
            </main>
        </div>
    );
}

export default App;