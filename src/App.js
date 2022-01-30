import './styles/App.css';
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './db/auth'
import { loginUser, logoutUser } from './store/user/user-thunk';
import { saveUser } from './db/functions/users';
import Routers from './routers/Routers';
import useFetchData from './hooks/use-fetch-data';
import useSeedProducts from './hooks/use-seed-products';
function App() {
  const userState = useSelector((state) => (state.userState))
  const dispatch = useDispatch()

  useSeedProducts()
  useFetchData('products')
  useState(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        loginUser({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          accessToken: user.accessToken,
          photoURL: user.photoURL
        })
        console.log(`login runs`)
        saveUser(user)
      } else {
        logoutUser()
      }
    })
  }, [])
  return (
    <Routers />
  );
}

export default App;
