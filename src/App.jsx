import React from "react";
import Login from "./pages/Login";
import { BrowserRouter, Route, Routes } from "react-router";
import Chat from "./pages/Chat";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<Chat/>} />        
        <Route path="/chat/:id?" element={<Chat/>} /> 
        
        <Route path="*" element={<h1>page not found</h1>} />

      </Routes>
    </BrowserRouter>
  );
}
