Parte 6 – Preguntas

1. ¿Por qué no es buena idea que un servicio haga demasiadas cosas?:

Porque cuando un servicio tiene demasiada lógica se vuelve difícil de mantener y de modificar. Cualquier cambio pequeño puede afectar otras partes del sistema y termina siendo más propenso a errores. Mantener las responsabilidades separadas hace el código más claro y manejable.

2. ¿Qué problema resuelve usar DTOs?:

Los DTOs ayudan a definir exactamente qué datos se esperan al crear o actualizar algo. Permiten validar la información que entra y evitar que lleguen datos incorrectos o innecesarios a la lógica del sistema.

3. ¿Qué harías si una cuota está parcialmente pagada y el total es bajo?:

Primero validaría el estado de la cuota y cuánto falta por pagar. Si el monto restante no cumple con las reglas del negocio o genera una inconsistencia, devolvería un error indicando que la operación no es válida.

4. ¿Qué entiendes por responsabilidad única?:

Es el principio de que cada parte del sistema debe encargarse de una sola cosa. Por ejemplo, en NestJS los controllers manejan las rutas, los services la lógica y los módulos organizan todo, lo que ayuda a que el código sea más fácil de mantener y entender