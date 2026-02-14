import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { GroupProvider } from './context/GroupContext';
import Home from './pages/Home';
import CreateGroup from './pages/CreateGroup';
import ExpenseDetails from './pages/ExpenseDetails';
import Settlement from './pages/Settlement';

function App() {
  return (
    <GroupProvider>
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/create-group" element={<CreateGroup />} />
                <Route path="/group/:id" element={<ExpenseDetails />} />
                <Route path="/settlement/:id" element={<Settlement />} />
            </Routes>
        </div>
    </GroupProvider>
  );
}

export default App;
