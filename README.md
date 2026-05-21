# Snake Game con React + Vite

Este proyecto es una implementación del juego clásico Snake usando React y Vite.

## Tecnologías utilizadas

- React
- Vite
- TypeScript
- CSS

## Instalación

Para instalar las dependencias:
# Snake Game con React + Vite

## Descripción

Este proyecto es una versión del juego clásico **Snake**, desarrollada con **React** y **Vite**. El objetivo es practicar el uso de componentes, props, estado con `useState` y efectos con `useEffect`.

En el juego, el jugador controla una serpiente que debe comer comida para crecer y aumentar su puntaje. La partida termina si la serpiente choca contra una pared o contra sí misma.

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

Entrar a la carpeta del proyecto:

```bash
cd snake-game
```

Instalar dependencias:

```bash
npm install
```

Ejecutar el proyecto:

```bash
npm run dev
```

Abrir en el navegador la URL que aparece en la terminal, normalmente:

```bash
http://localhost:5173
```

## Cómo jugar

1. Presiona **Iniciar juego** en la pantalla inicial.
2. Usa las flechas del teclado para mover la serpiente.
3. Come la comida blanca para ganar puntos.
4. Cada vez que comes, la serpiente crece.
5. Pierdes si chocas contra una pared o contra tu propio cuerpo.
6. Al perder, puedes presionar **Reiniciar** para jugar otra vez.

## Funciones incluidas

- Movimiento de la serpiente con el teclado.
- Crecimiento al comer comida.
- Sistema de puntaje.
- Detección de colisiones con paredes y consigo misma.
- Pantalla de inicio.
- Pantalla de Game Over.
- Botón para reiniciar la partida.
- Animaciones suaves en la serpiente y la comida.
- Aumento de velocidad conforme sube el puntaje.

## Estructura del proyecto

```txt
src/
├── components/
│   ├── Board.jsx
│   ├── Snake.jsx
│   ├── Food.jsx
│   └── Score.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Componentes principales

- `App`: maneja la lógica principal del juego, incluyendo el estado, el movimiento, las colisiones, el puntaje y el reinicio.
- `Board`: muestra el tablero del juego.
- `Snake`: representa visualmente la serpiente.
- `Food`: representa la comida.
- `Score`: muestra el puntaje actual.

## Comandos útiles

Instalar dependencias:

```bash
npm install
```

Ejecutar el proyecto:

```bash
npm run dev
```

Crear una versión de producción:

```bash
npm run build
```
```bash
npm install