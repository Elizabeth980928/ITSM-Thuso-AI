import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import OtherSystemPage from "./OtherSystemPage";
import App from "./App";

export default function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OtherSystemPage />} />
        <Route path="/assistant" element={<App />} />
      </Routes>
    </BrowserRouter>
  );
}