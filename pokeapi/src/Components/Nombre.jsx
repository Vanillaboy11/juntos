import React, { useEffect } from 'react';

export default function Nombre({Children}){
    let nombre = 'Pepe';
    useEffect(() => {
        nombre = 'Villegas';
    }), [];

    return (
        <>
            <div>{Nombre}</div>
            <div>{Children}</div>
        </>
    )
}