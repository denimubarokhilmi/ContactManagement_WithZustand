import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import DashboardLayout from "./components/DashboardLayout.jsx";
import ContactCreate from "./components/Contact/ContactCreate.jsx";
import ContactList from "./components/Contact/ContactList.jsx";
import ContactEdit from "./components/Contact/ContactEdit.jsx";
import ContactDetail from "./components/Contact/ContactDetail.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        // dashboard
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<ContactList />} />
          <Route path="contacts/create" element={<ContactCreate />} />
          <Route path="contacts/:id">
            <Route path="details" index element={<ContactDetail />} />
            <Route path="edit" element={<ContactEdit />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
