import { Component } from "react";
import Producto from "./Producto.jsx";


class Tienda extends Component {
    constructor(props) {
        super(props);

   
        this.state = {
            productos: [//para simular una base de datos de productos por mientras no se conecta a una base de datos real
                { id: 1, nombre: "Producto 1", precio: 10000 }, 
                { id: 2, nombre: "Producto 2", precio: 19990 },
                { id: 3, nombre: "Producto 3", precio: 5990 },
            ],
            carrito: []//agrego arreglo para almacenar los productos agregados al carrito
        }

        
    }

    agregarAlCarrito = (producto) => {
        this.setState((prevState) => ({
            carrito: [...prevState.carrito, producto]
        }));
    }

    render() {
        return (
            <div>
                <h1>Tienda</h1>
                {this.state.productos.map((producto) => (//se recorre el arreglo de productos y se renderiza un componente Producto para cada uno.
                    <Producto key={producto.id} producto={producto} onagregar={this.agregarAlCarrito} />    //se pasa el objeto producto y la función para agregar al carrito como props al componente Producto
                ))}

                <h2>Carrito de compras</h2>
                <p>Total de productos en el carrito: {this.state.carrito.length}</p>

            </div>
        )
    }
}

export default Tienda