import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NoteView from './pages/NoteView';
import ShareView from './pages/ShareView';

function Protected({ children }) {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="p-8">Loading...</div>;
  return user ? children : <Navigate to="/login" />;
}

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/" element={<Protected><Dashboard/></Protected>} />
        <Route path="/note/:id" element={<Protected><NoteView/></Protected>} />
        <Route path="/share/:token" element={<ShareView/>} />
      </Routes>
    </BrowserRouter>
  );
}
