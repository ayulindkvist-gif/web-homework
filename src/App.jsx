import React, { useState, useEffect } from 'react';
import { StoreProvider } from './context/StoreContext';
import TopNavigation from './components/Navigation/TopNavigation';
import BottomNavigation from './components/Navigation/BottomNavigation';
import Dashboard from './components/Dashboard/Dashboard';
import HabitForm from './components/HabitForm/HabitForm';
import Profile from './components/Profile/Profile';
import DeleteModal from './components/Modal/DeleteModal';
import './App.css';

function App() {
    const [activeScreen, setActiveScreen] = useState('dashboard');

    useEffect(() => {
        const handleNavigate = (e) => {
            setActiveScreen(e.detail);
        };

        window.addEventListener('navigate', handleNavigate);
        return () => window.removeEventListener('navigate', handleNavigate);
    }, []);

    return (
        <StoreProvider>
            <div className="app">
                <TopNavigation 
                    activeScreen={activeScreen} 
                    setActiveScreen={setActiveScreen} 
                />
                <BottomNavigation 
                    activeScreen={activeScreen} 
                    setActiveScreen={setActiveScreen} 
                />
                
                {activeScreen === 'dashboard' && <Dashboard />}
                {activeScreen === 'form' && <HabitForm setActiveScreen={setActiveScreen} />}
                {activeScreen === 'profile' && <Profile />}
                
                <DeleteModal />
            </div>
        </StoreProvider>
    );
}

export default App;

