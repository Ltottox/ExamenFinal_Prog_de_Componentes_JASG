function Producto({ producto, onagregar }) {
  return (
    <article className="card p-3 mb-3">
      <div className="card-body">
        <h2 className="card-title h5">{producto.nombre}</h2>
        <p className="card-text">Precio: ${producto.precio}</p>
      </div>

      <button type="button" className="btn btn-primary" onClick={() => onagregar(producto)}> Agregar al carrito </button>
    </article>
  );
}

export default Producto

 