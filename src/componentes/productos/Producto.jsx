function Producto({ producto, onagregar }) {
  return (
    <article>
      <h2>{producto.nombre}</h2>
      <p>Precio: ${producto.precio}</p>

      <button type="button" onClick={() => onagregar(producto)}>Agregar al carrito</button>
    </article>
  );
}

export default Producto

