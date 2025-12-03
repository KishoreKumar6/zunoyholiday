import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import HolidayList from "./components/HolidayList";
import ViewPage from "./components/ViewPage";
import CreateProfile from "./components/CreateProfile";
import AdminManagement from "./components/AdminManagement";
import EditPage from "./components/EditPage";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          <Route path="holidaylist" element={<HolidayList />} />
          <Route path="admin" element={<AdminManagement />} />
          <Route path="/view/:id" element={<ViewPage />} />
          <Route path="/update/:id" element={<EditPage />} />
          <Route path="holidaylist/create" element={<CreateProfile />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
