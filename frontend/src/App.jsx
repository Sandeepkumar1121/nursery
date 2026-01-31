// eslint-disable-next-line no-unused-vars
import React, {useEffect} from 'react';
import Home from './components/pages/Home';
import AllProducts from './components/pages/AllProducts';
import LogIn from './components/pages/LogIn';
import SignUp from './components/pages/SignUp';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Cart from './components/pages/Cart';
import Profile from './components/pages/Profile'
import AboutUs from './components/pages/AboutUs'
import ViewPlantDetails from './components/ViewPlantDetails/ViewPlantDetails';
import { useDispatch, useSelector } from 'react-redux';
import { authActions } from './store/auth';
import {Routes,Route} from "react-router-dom";
import Favourites from './components/Profile/Favourites';
import Settings from './components/Profile/Settings';
import UserOrderHistory from './components/Profile/UserOrderHistory';
const App = () => {
  const dispatch = useDispatch();
  const role = useSelector((state)=> state.auth.role);
  useEffect(()=>{
    if(localStorage.getItem("id") && localStorage.getItem("token") && localStorage.getItem("role")){
      dispatch(authActions.login());
      dispatch(authActions.changeRole(localStorage.getItem("role")));
    }
  },[]);
  return (
    <div>
        <Navbar/>
        <Routes>
          <Route exact path="/" element={<Home/>} />
          <Route path="/all-products" element={<AllProducts/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/profile" element={<Profile/>}>
            <Route index element={<Favourites />} />
            <Route path="/profile/orderHistory" element={<UserOrderHistory />} />
            <Route path="/profile/settings" element={<Settings />} />
          </Route>
          <Route path="/AboutUs" element={<AboutUs/>}/>
          <Route path="/LogIn" element={<LogIn/>}/>
          <Route path="/SignUp" element={<SignUp/>}/>
          <Route path="/get-plant-by-id/:id" element={<ViewPlantDetails/>}/>
        </Routes>
        <Footer/>
    </div>
  )
}

export default App