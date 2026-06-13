# JWT Secure Identity Service

Servicio robusto de gestión de identidades y autenticación diseñado bajo principios de **Arquitectura Limpia** y **TypeScript**. Esta API proporciona una solución segura para el manejo de usuarios, integrando seguridad mediante JSON Web Tokens (JWT), encriptación de contraseñas con Bcrypt y un flujo completo de verificación de cuentas a través de correo electrónico utilizando Nodemailer.

Ideal como base sólida y escalable para aplicaciones modernas que requieren un control de acceso riguroso y una estructura de código desacoplada mediante el uso de patrones como el **Adaptador**.

## Instalación

1. Clonar .env.template a .env y configurar las variables de entorno
2. Ejecutar `npm install` para instalar las dependencias
3. En caso de necesitar base de datos, configurar el docker-compose.yml y ejecutar `docker-compose up -d` para levantar los servicios deseados.
4. Ejecutar `npm run dev` para levantar el proyecto en modo desarrollo

## Scripts disponibles

- `npm run dev`: Inicia la aplicación en modo desarrollo con recarga automática.
- `npm run build`: Compila el proyecto de TypeScript a JavaScript.
- `npm run start`: Inicia la aplicación en producción (requiere build previo).
- `npm run seed`: Llena la base de datos con datos de prueba.
