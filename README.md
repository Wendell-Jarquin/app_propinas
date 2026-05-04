# App de Propinas - Tip & Split

## Asignacion

Desarrollar una aplicacion movil que permita a un grupo de personas calcular rapidamente cuanto deben dejar de propina y cuanto paga cada persona. Se debe aplicar arquitectura modular, reutilizacion de componentes y separacion de logica de negocio con un Custom Hook.

Requerimientos principales:

- Pantalla en tres secciones: resultados, controles y teclado numerico personalizado.
- Propinas con botones 10%, 15% y 20% con estado activo.
- Contador de personas con minimo 1.
- Teclado numerico personalizado (0-9, punto y borrar).
- Logica en hook `useTipCalculator` con recalculo en tiempo real.
- Feedback con `expo-haptics` en teclado y contador.
- Bonus: propina custom y soporte landscape.

## Clonar y ejecutar

```bash
git clone <https://github.com/Wendell-Jarquin/app_propinas.git>
cd AppPropinas
npm install
npx expo start
```
