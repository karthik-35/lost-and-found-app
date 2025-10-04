// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import ItemsList from "./pages/ItemsList";
import ItemDetail from "./pages/ItemDetail";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* HashRouter eliminates server 404s on deep links */}
    <HashRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<ItemsList />} />
          <Route path="items/:id" element={<ItemDetail />} />
        </Route>
      </Routes>
    </HashRouter>
  </React.StrictMode>
);
