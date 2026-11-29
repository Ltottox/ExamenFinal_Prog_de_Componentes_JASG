function Producto({ producto }) {
  return (
    <article>
      <h2>{producto.nombre}</h2>
      <p>Precio: ${producto.precio.toFixed(3)}</p>

      <button type="button" onClick={() => alert(`Agregado al carrito: ${producto.nombre}`)}>Agregar al carrito</button>
    </article>
  );
}

export default Producto

