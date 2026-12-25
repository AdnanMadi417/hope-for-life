import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "Layout";
import Home from "pages/Home";
import NotFound from "pages/NotFound";

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      {/* Old page addresses open the matching section. */}
      <Route path="/about" element={<Navigate to="/#story" replace />} />
      <Route path="/donate" element={<Navigate to="/#help" replace />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default App;
