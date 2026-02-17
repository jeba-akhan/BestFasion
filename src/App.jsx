import React from 'react'
import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider,
} from "react-router-dom";
import RootLayer from './RootLayer';
import Home from './pages/Home';
import { ProductPage } from './Component/ProductPage';
import SignUP from './pages/SignUP';

const router = createBrowserRouter(
  createRoutesFromElements(
      <Route path="/" element={<RootLayer />} >
        <Route index element={<Home />} />
        <Route path='/our/product' element={<ProductPage />} />
        <Route path='/sign/up' element={<SignUP/>} />
        
      </Route>
  )
);

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App