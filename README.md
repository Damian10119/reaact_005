# Sistema de Gestión de Recordatorios

Aplicación web desarrollada con React para gestionar recordatorios con diferentes estados y prioridades.

##  Instalación

1. Clonar el repositorio:
```bash
git clone [reminders_front]
cd [nombre-carpeta]
```

2. Instalar dependencias:
```bash
npm install
```

## Ejecutar la aplicación

Modo desarrollo:
```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

## Arquitectura de Componentes

### Estructura del proyecto:
```
src/
├── components/
│   ├── Alert.jsx          # Componente para mostrar alertas
│   ├── LoadingSpinner.jsx # Indicador de carga
│   └── ReminderForm.jsx   # Formulario de recordatorios
├── services/
│   └── api.js             # Servicio para consumir la API
└── App.jsx                # Componente principal
```

### Componentes principales:

#### 1. **App.jsx**
- **Responsabilidad:** Orquestar toda la aplicación
- **Estado:** Gestiona recordatorios, filtros, modal, alertas
- **Funciones clave:**
  - `loadReminders()` - Carga todos los recordatorios
  - `handleCreate()` - Abre modal para crear
  - `handleEdit(reminder)` - Abre modal para editar
  - `handleSubmit(data)` - Guarda recordatorio (crear/actualizar)
  - `handleDelete(id)` - Elimina recordatorio
  - `handleSearch()` - Busca por título
  - `handleFilterStatus()` - Filtra por estado
  - `handleFilterPriority()` - Filtra por prioridad

#### 2. **ReminderForm.jsx**
- **Responsabilidad:** Formulario de creación/edición
- **Props:** `reminder`, `onSubmit`, `onCancel`
- **Características:**
  - Validación client-side
  - Contadores de caracteres
  - Estados de carga
  - Manejo de errores

#### 3. **Alert.jsx**
- **Responsabilidad:** Mostrar mensajes al usuario
- **Props:** `type`, `message`, `onClose`
- **Tipos:** success, error, warning, info
- **Auto-desaparece:** 5 segundos

#### 4. **LoadingSpinner.jsx**
- **Responsabilidad:** Indicador visual de carga
- **Sin props**
- Usado durante operaciones asíncronas

#### 5. **api.js**
- **Responsabilidad:** Centralizar llamadas HTTP
- **Endpoints implementados:**
  - GET `/reminders` - Obtener todos
  - GET `/reminders/{id}` - Obtener uno
  - POST `/reminders` - Crear
  - PUT `/reminders/{id}` - Actualizar
  - DELETE `/reminders/{id}` - Eliminar
  - GET `/reminders/status/{status}` - Filtrar por estado
  - GET `/reminders/priority/{priority}` - Filtrar por prioridad
  - GET `/reminders/search?title={title}` - Buscar por título

## Modelo de Datos
```javascript
{
  id: Number,              // Autogenerado
  title: String,           // 3-80 caracteres, requerido
  description: String,     // Máx 300 caracteres, opcional
  due_at: DateTime,        // Fecha y hora, requerido
  priority: Enum,          // LOW, MEDIUM, HIGH
  status: Enum             // PENDING, DONE, CANCELED
}
```

## Funcionalidades

- ✅ Crear recordatorios
- ✅ Editar recordatorios
- ✅ Eliminar recordatorios (con confirmación)
- ✅ Listar todos los recordatorios
- ✅ Buscar por título
- ✅ Filtrar por estado
- ✅ Filtrar por prioridad
- ✅ Badges de estado temporal (Vencido/Próximo/Normal)
- ✅ Validaciones en tiempo real
- ✅ Interfaz responsive
- ✅ Alertas de feedback

## Tecnologías

- **React 18** - Framework principal
- **Tailwind CSS** - Estilos
- **Fetch API** - Peticiones HTTP
- **Vite** - Bundler y dev server


## Capturas de Pantalla

### Vista Principal
![Vista Principal](./screenshots/Capturadepantalla.png)

### Crear/Editar Recordatorio
![Modal de Formulario](./screenshots/Capturadepantalla1.png)

### Filtros
![Barra de Filtros](./screenshots/Capturadepantalla2.png)

### Alertas
![Mensaje de Éxito](./screenshots/Capturadepantalla3.png)



## Autor

[Damian Alejandro Pillajo Gualoto]

## Licencia

Este proyecto fue desarrollado como práctica académica.
