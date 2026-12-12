
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import Navbars from './Components/Navbars';
import HomePage from './Components/HomePage';
import Blogwrite from './Components/Blogwrite';

import AdminDashboard from './Components/Admin/AdminDashboard';
import AdminBlogEditor from './Components/Admin/AdminBlogEditor';

function App() {
  return (
    <BrowserRouter>
      <Navbars />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/write" element={<Blogwrite />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/create" element={<AdminBlogEditor />} />
        <Route path="/admin/edit/:id" element={<AdminBlogEditor />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
