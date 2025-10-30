# 💻 EmpleadosAppFinal - Frontend en Angular

## 👨‍💻 Proyecto desarrollado por
**Samuel Vale**  
Universidad Adventista de Bolivia (UAB)  
Carrera: Ingeniería en Sistemas  
Materia: Tecnologías de Internet  
Gestión: 2025  

---

## 🚀 Descripción del Proyecto
Este proyecto corresponde al **frontend** del sistema de gestión de empleados, desarrollado en **Angular 16**.  
El objetivo principal es **consumir la API REST** creada en **Laravel**, mostrando una interfaz web funcional y moderna  
para la administración de empleados (listado, registro y eliminación).

El sistema permite visualizar los empleados registrados, añadir nuevos y sincronizar datos directamente con la base de datos MySQL del backend.

---

## ⚙️ Tecnologías Utilizadas

- **Angular 16**
- **TypeScript**
- **HTML5 y CSS3**
- **Bootstrap 5**
- **Node.js 20+**
- **RxJS** para manejo de peticiones asíncronas
- **HttpClient** para conexión con la API Laravel

---

## 🧱 Estructura del Proyecto

src/
├── app/
│ ├── components/
│ │ └── empleados/
│ │ ├── empleados.component.ts # Lógica del componente principal
│ │ ├── empleados.component.html # Estructura visual (tabla y formulario)
│ │ └── empleados.component.css # Estilos personalizados
│ ├── services/
│ │ └── empleados.service.ts # Conexión HTTP con el backend Laravel
│ └── app.module.ts # Configuración general del módulo
├── assets/ # Recursos estáticos
└── index.html # Página principal

yaml
Copiar código

---

## 🧩 Funcionalidades principales

| Función | Descripción |
|----------|-------------|
| 📋 **Listar empleados** | Muestra todos los empleados obtenidos del backend. |
| ➕ **Agregar empleado** | Permite registrar un nuevo empleado mediante un formulario. |
| ❌ **Eliminar empleado** | Opción para eliminar un empleado existente. |
| 🔄 **Sincronización en tiempo real** | Actualiza automáticamente la lista sin recargar la página. |

---

## 🧰 Instalación y Ejecución

### 1️⃣ Clonar el proyecto
```bash
git clone https://github.com/TU_USUARIO/empleadosAppFinal.git
cd empleadosAppFinal
2️⃣ Instalar dependencias
bash
Copiar código
npm install
3️⃣ Ejecutar el servidor de desarrollo
bash
Copiar código
ng serve -o
Esto abrirá automáticamente el proyecto en tu navegador:

🌐 http://localhost:4200

🔗 Conexión con el Backend
Para que el sistema funcione correctamente, el backend en Laravel debe estar en ejecución.
Asegúrate de correr el siguiente comando en la carpeta del backend:

bash
Copiar código
php artisan serve
El frontend consumirá la API disponible en:

arduino
Copiar código
http://127.0.0.1:8000/api/empleados
⚠️ Problemas encontrados y soluciones aplicadas
Problema	Causa	Solución
❌ ng no se reconocía como comando	CLI de Angular no instalado globalmente	Instalado con npm install -g @angular/cli
⚠️ Error al conectar con backend	CORS no configurado en Laravel	Se permitió 'allowed_origins' => ['*'] en config/cors.php
❌ Problemas con rutas en PowerShell	Rutas absolutas incorrectas	Se corrigieron rutas en cd C:\angular\empleadosAppFinal
🎨 Interfaz sin estilos	Falta de estilos en Angular	Se añadieron estilos en empleados.component.css
⚙️ Error TS7006 (tipo any)	Parámetros sin tipar en TypeScript	Se definieron tipos explícitos en observables

🎨 Diseño visual
Encabezado: “EmpleadosAppFinal”

Tabla: muestra ID, Nombre, Cargo y Correo electrónico

Formulario: campos controlados con ngModel

Botones: colores distintivos (Agregar, Eliminar)

Card central: mensaje animado de entrega

📣 Mensaje final en la aplicación:

✅ “¡Está listo Inge, apruébeme por favor!” 😎

🧠 Lecciones aprendidas
El módulo HttpClient de Angular facilita la conexión con APIs Laravel.

Los errores CORS son comunes, pero simples de resolver con buena configuración.

Angular promueve una estructura modular y escalable.

Mantener sincronía entre backend y frontend garantiza un flujo estable.

Importancia del control de versiones (Git/GitHub) para trabajo en equipo.

🧾 Dependencias Clave
json
Copiar código
"@angular/core": "^16.2.0",
"@angular/common/http": "^16.2.0",
"rxjs": "^7.8.0",
"typescript": "^5.2.0"
🏁 Resultado final
Elemento	Estado
Backend (Laravel)	✅ Funcionando en http://127.0.0.1:8000
Frontend (Angular)	✅ Funcionando en http://localhost:4200
Conexión API	✅ Exitosa
Presentación visual	✅ Lista para examen

