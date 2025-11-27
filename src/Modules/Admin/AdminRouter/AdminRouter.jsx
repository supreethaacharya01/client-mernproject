import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Dashboard from '../AdminComponents/Dashboard';
import ClippedDrawer from '../AdminComponents/ClippedDrawer';
import Viewuser from '../AdminComponents/Viewuser';
import AddCategory from '../AdminComponents/AddCategory';
import ViewCategoty from '../AdminComponents/ViewCategoty';
import Updatecategory  from '../AdminComponents/Updatecategory';
import AddProduct from '../AdminComponents/AddProduct';
import ViewProduct from '../AdminComponents/ViewProduct';
import Updateproduct from '../AdminComponents/Updateproduct';
import ConstexProvider from '../../../ConstexProvider';

export default function AdminRouter() {
  return (
    <div>
      <ClippedDrawer/>

      <Routes>
        <Route path="/"  element={<Dashboard/>} />
      </Routes>

      <ConstexProvider>
      <Routes>
      <Route path="/Viewuser"  element={<Viewuser/>} />
      <Route path="/AddCategory"  element={<AddCategory/>} />
      <Route path="/ViewCategory"  element={<ViewCategoty/>} />
      <Route path="/Updatecategory/:cid"  element={<Updatecategory/>} />
      <Route path="/AddProduct"  element={<AddProduct/>} />
      <Route path="/ViewProduct"  element={<ViewProduct/>} />
      <Route path="/Updateproduct/:pid"  element={<Updateproduct/>} />
   </Routes>
   </ConstexProvider>
    </div>
  )
}
