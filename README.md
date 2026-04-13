# Práctica de Interfaces en React Native - Clase 5

Este proyecto consiste en la replicación de una interfaz móvil detallada, desarrollada como parte de la materia **Desarrollo de Aplicativos Móviles**. El enfoque principal de la práctica es el dominio del componente `<Image />` y la manipulación avanzada de estilos en React Native.

## 🚀 Objetivos Académicos
El desarrollo se centró en aplicar los conceptos de la **Clase 5**, específicamente:
- **Gestión de Imágenes Locales:** Implementación de un objeto de mapeo para optimizar la carga de recursos mediante `require()`.
- **Propiedades de Visualización (`resizeMode`):** - Uso de `cover` para fondos y recortes de información controlados.
  - Uso de `contain` para mantener la integridad de logos.
  - Uso de `stretch` para evaluar la deformación intencional de componentes visuales.
- **Estilos de Contenedores:** Aplicación de bordes específicos (`borderTopWidth`, `borderLeftWidth`, etc.), radios de curvatura (`borderRadius`) y control de desbordamiento (`overflow: 'hidden'`).
- **Layout y Posicionamiento:** Superposición de elementos mediante `position: 'absolute'` para crear efectos de fondo de pantalla.

## 📂 Estructura de Estilos
La interfaz se divide en tres bloques principales con comportamientos distintos:
1. **Bloque Superior:** Contenedor con bordes laterales rojos, fondo blanco y un mini-contenedor con borde naranja.
2. **Bloque Medio:** Caja con bordes redondeados y contorno rojo total, aplicando un recorte de imagen mediante `resizeMode: 'cover'`.
3. **Bloque Inferior:** Contenedor con bordes rojos únicamente en la parte superior e inferior, utilizando `resizeMode: 'stretch'` para el logo de React.
