# Three.js Project - Esfera con Controles de Cámara

Este proyecto es un ejemplo simple de Three.js que muestra una esfera 3D con controles de cámara interactivos.

## 🚀 Características

- ✨ Esfera 3D animada con rotación automática
- 🎮 Controles de cámara OrbitControls
- 💡 Sistema de iluminación múltiple
- 🌟 Partículas de fondo
- 📱 Responsive design
- 🎨 Materiales realistas con sombras

## 🛠️ Instalación

1. Instalar las dependencias:

```bash
npm install
```

2. Ejecutar en modo desarrollo:

```bash
npm run dev
```

3. Construir para producción:

```bash
npm run build
```

## 🎮 Controles

- **Click + Arrastrar**: Rotar la cámara alrededor de la esfera
- **Rueda del ratón**: Hacer zoom in/out
- **Click derecho + Arrastrar**: Mover la cámara (pan)

## 📁 Estructura del Proyecto

```
├── index.html          # Archivo HTML principal
├── src/
│   └── main.js         # Código principal de Three.js
├── vite.config.js      # Configuración de Vite
└── package.json        # Dependencias y scripts
```

## 🔧 Tecnologías

- **Three.js**: Librería 3D para JavaScript
- **Vite**: Build tool y servidor de desarrollo
- **OrbitControls**: Para controles de cámara interactivos

## 🎨 Personalización

Puedes modificar fácilmente:

- **Color de la esfera**: Cambia el valor `color` en el material
- **Tamaño**: Modifica el primer parámetro de `SphereGeometry`
- **Velocidad de animación**: Ajusta los valores en la función `animate()`
- **Iluminación**: Modifica las luces en `createLights()`

¡Disfruta experimentando con Three.js! 🎉
