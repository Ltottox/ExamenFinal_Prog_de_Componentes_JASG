import { Component } from "react";
import { auth } from "../../firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

class Autenticacion extends Component {
    constructor(props) {
        super(props);   

        this.state = {
            email: "",
            password: "",
            mensaje: "",
           
        };
    }

    handleChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
    }

    registrarUsuario = async (e) => {
        try {
            await createUserWithEmailAndPassword(auth, this.state.email, this.state.password);
            this.setState({ mensaje: "Usuario registrado exitosamente." });
        } catch (error) {
            this.setState({ mensaje: `Error al registrar usuario, revisa los datos ingresados: ${error.message}` });
        }
    }

    iniciarSesion = async (e) => {
        try {
            await signInWithEmailAndPassword(auth, this.state.email, this.state.password);
            this.setState({ mensaje: "Sesión iniciada exitosamente." });
        } catch (error) {
            this.setState({ mensaje: `Error al iniciar sesión, revisa los datos ingresados: ${error.message}` });
        }
    }

    render() {
        return (
            <section className="container py-4">
                <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px" }}>
                    <h2 className="card-title">acceso usuario</h2>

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
                    </div>
                    <div className="mb-3">
                        <label className="form-label" htmlFor="password">Password:</label>
                        <input
                            className="form-control"
                            type="password"
                            id="password"
                            name="password"
                            value={this.state.password}
                            onChange={this.handleChange}
                        />
                    </div>

                    <div className="d-flex justify-content-between">
                        <button type="button" className="btn btn-primary" onClick={this.registrarUsuario}>Registrar</button>
                        <button type="button" className="btn btn-success" onClick={this.iniciarSesion}>Iniciar Sesión</button>
                    </div>

                    {this.state.mensaje && (
                        <div className="alert alert-info mt-3" role="alert">
                            {this.state.mensaje}
                        </div>
                    )}
                </div>
            </section>
        );
    }
    
}
export default Autenticacion;