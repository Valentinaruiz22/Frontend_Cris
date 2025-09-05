import React, {useState,
               useEffect
} from 'react'
import axios from 'axios'

export default function ListaCategorias() {

    const [productos, setProductos] 
              = useState([])
    useEffect(() => {
        //definir la función 
        // para traer produsctos 
        //desde backend
        async function traerProductos() {
           //traer response desde backend 
           // eslint-disable-next-line no-undef
           const response = await axios.get("http://localhost:8000/productos")
           //almacenar datos en el estado
           setProductos(response.data)
        }
        //llamar función
        traerProductos()
    }, [])


  return (

    <>
         <h1>ListaCategorias</h1>
         <table>
            <thead>
                <tr>
                    <th>id</th>
                    <th>nombre</th>
                </tr>
            </thead>
            <tbody>
                {productos.map((p) => (
                  <tr>
                    <td>{p.id}</td>
                    <td>{p.nombre}</td>
                  </tr>
                ))}
            </tbody>
         </table>
    </>
    
  )
}