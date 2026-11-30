import { Component } from "react";
import Producto from "./Producto.jsx";


class Tienda extends Component {
    constructor(props) {
        super(props);

   
        this.state = {//estado inicial del componente Tienda
            productos: [//para simular una base de datos de productos por mientras no se conecta a una base de datos real
                { id: 1, nombre: "Producto 1", precio: 10000 }, 
                { id: 2, nombre: "Producto 2", precio: 19990 },
                { id: 3, nombre: "Producto 3", precio: 5990 },
            ],
            carrito: []//agrego arreglo para almacenar los productos agregados al carrito
        }

        
    }

    agregarAlCarrito = (producto) => {
        this.setState((prevState) => ({ //actualizo el estado del carrito agregando el producto seleccionado
            carrito: [...prevState.carrito, producto] /*aquí se agrega el producto al carrito*/
        }));
    }

    render() {
        return (
            <main className="container py-4"> {/*se agrega clase container para centrar el contenido y py-4 para agregar padding vertical*/}
                <h1 className="text-center mb-4">Tienda</h1>{/*se agrega clase text-center para centrar el título y mb-4 para agregar margen inferior*/}
                
                <div className="row g-3">{/*se agrega clase row para crear una fila de productos*/}
                {this.state.productos.map((producto) => (//se recorre el arreglo de productos y se renderiza un componente Producto para cada uno.
                   <div className="col-12 col-sm-6 col-lg-4" key={producto.id}> {/*se agrega clase col-md-4 para que cada producto ocupe 1/3 del ancho de la fila en pantallas medianas y grandes*/}
                    <Producto producto={producto} onagregar={this.agregarAlCarrito} />    {/*se pasa el objeto producto y la función para agregar al carrito como props al componente Producto*/}
                   </div>
                ))}
                </div>      
                

                <hr className="my-4" /> {/*se agrega una línea horizontal para separar la sección de productos del carrito*/}

                {/* Sección del carrito de compras */}
                <section className="card mt-4"> 
                    <div className="card-body">
                        <h2 className="card-title h4">Carrito de compras</h2>
                        <p className="card-text">Total de productos en el carrito: {this.state.carrito.length}
                        </p>
      </div>
    </section>

                <hr className="my-4" /> {/*se agrega una línea horizontal para separar la sección de formulario*/}

            </main>
        )
    }
}

export default Tienda