# Reto 33: ¿En qué número estoy pensando?

## Descripción sobre el uso de decoradores

En la implementación del juego **«¿En qué número estoy pensando?»** se emplearon dos decoradores en TypeScript y Angular:

- **Decorador `@Component`:** Se aplicó sobre la clase `App` (`src/app/app.ts`) para configurar el componente principal de forma *standalone*, asociar su plantilla (`app.html`) y estilos (`app.css`), e importar `FormsModule` para enlazar el valor ingresado por el usuario mediante `ngModel`.
- **Decorador `@MedirTiempo()`:** Se implementó en `src/app/medir-tiempo.decorator.ts` envolviendo el método original (`descriptor.value`) y midiendo su duración con `performance.now()`. Al aplicarlo sobre `iniciarJuego()` y `comprobarNumero()`, permite registrar en la consola del navegador cuánto tarda cada ejecución en milisegundos al iniciar/reiniciar la partida o al evaluar un intento.
