import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';

import Layout from './Components/Layout.jsx';
import Home from './Components/Home.jsx';
import About from './Components/About.jsx';
import Portofolio from './Components/Portofolio.jsx';
import Contact from './Components/Contact.jsx'; 
import Notfound from './Components/Notfound.jsx';

let x = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> }, 
      { path: 'about', element: <About /> },
      { path: 'portofolio', element: <Portofolio /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <Notfound /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={x} />;
}

export default App;