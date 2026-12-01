
# Tienda React JASG

Proyecto académico desarrollado para el examen final de Programación de Componentes React.

## Ejercicio 1: Tienda y carrito

La tienda muestra productos con componentes padre e hijo. El padre recorre la lista con `map()` y envía los datos y una función callback mediante `props`. El carrito se actualiza con `this.setState`.

## Ejercicio 2: Formulario y Firestore

El formulario de contacto solicita nombre y correo. `simple-react-validator` valida los datos y, al enviar el formulario, se guardan en la colección `contactos` de Firestore.

## Ejercicio 3: Bootstrap, Firebase y Android

Se aplicaron estilos de Bootstrap y se implementó registro e inicio de sesión con Firebase Authentication. La aplicación web se empaquetó con Cordova para Android. El APK release fue firmado y probado en un teléfono.

**Firebase Storage quedó pendiente de implementación.**

## Tecnologías

- React y Vite
- Bootstrap
- Firebase Authentication y Cloud Firestore
- Cordova y Android

## Ejecutar la página localmente

```bash
npm install
npm run dev





---------------------------------------------------------------------------------------------------------------------------------------
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
