import React from 'react'
import { useRouteError } from 'react-router-dom'

const ErrorPage = () => {

    const error = useRouteError();
    console.log(error);
    
  return (
    <>
    <h1>Ops!</h1>
    <p>Ocorreu um erro: {<h1>{error.statusText}</h1>}</p>
   
    </>
  )
}

export default ErrorPage