import React, { useContext, useEffect } from 'react'
import { AppContext } from '../context/AppContext'

export default function MiComponente({chidren}) {
    const {user, setUser} = useContext(AppContext);
  
    setUser('abC');
    console.log(JSON.stringify(user));

  return (
    <>
        <div>{chidren}</div>
    </>
  );
}