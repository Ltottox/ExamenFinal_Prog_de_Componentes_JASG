import {Component} from "react";
import SimpleReactValidator from "simple-react-validator";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebase.js";

class Formulario extends Component {
    constructor(props) {
        super(props);
        
        this.state = {
            nombre: "",
            email: "",
        };
        
        this.validator = new SimpleReactValidator({
            messages: {
                required: "Este campo es obligatorio.",
                email: "Por favor, ingresa un correo electrónico válido.",
                alpha_space: "El nombre solo puede contener letras y espacios."
            }
        });
    }

    handleChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
    }
    /*   */
    handleSubmit = async (e) => { 
        e.preventDefault();
        if (this.validator.allValid()) {
            try {
                const docRef = await addDoc(collection(db, "contactos"), {
                    nombre: this.state.nombre,
                    email: this.state.email
                });
                console.log("Formulario enviado:", docRef.id);
            } catch (error) {
                console.error("Error al enviar el formulario:", error);
            }
        } else {
            this.validator.showMessages();
            this.forceUpdate();
        }
    }

    render() {
        return (
        <div className="container py-4" >  
           <div className="formulario card shadow p-4" mx-auto>
            <h2 className="card-title">Formulario de contacto</h2>     

            <form noValidate onSubmit={this.handleSubmit}> 
                <div className="mb-3" >
                    <label className="form-label" htmlFor="nombre">Nombre:</label>
                    <input
                        className="form-control"
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={this.state.nombre}
                        onChange={this.handleChange}
                        
                    />
                    {this.validator.message('nombre', this.state.nombre, 'required|alpha_space')}
                </div>
                <div className="mb-3">
                    <label className="form-label" htmlFor="email">Email:</label>
                    <input
                        className="form-control"
                        type="email"
                        id="email"
                        name="email"
                        value={this.state.email}
                        onChange={this.handleChange}
                    />
                    {this.validator.message('email', this.state.email, 'required|email')}
                </div>
                <button type="submit" className="btn btn-primary">Enviar</button>
            </form>
              </div>
              </div>
        );
    }   
}

export default Formulario;