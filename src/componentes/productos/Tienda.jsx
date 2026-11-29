import { Component } from "react";
import Producto from "./Producto.jsx";

class Tienda extends Component {
    constructor(props) {
        super(props);

   
        this.state = {
            productos: [//para simular una base de datos de productos por mientras no se conecta a una base de datos real
                { id: 1, nombre: "Producto 1", precio: 100.000 }, 
                { id: 2, nombre: "Producto 2", precio: 19.990 },
                { id: 3, nombre: "Producto 3", precio: 5.990 },
            ],
        }
    }

    render() {
        return (
            <div>
                <h1>Tienda</h1>
                {this.state.productos.map((producto) => (//se recorre el arreglo de productos y se renderiza un componente Producto para cada uno
                    <Producto key={producto.id} producto={producto} />//se pasa el objeto producto como prop al componente Producto
                ))}
            </div>
        )
    }
}

export default Tienda