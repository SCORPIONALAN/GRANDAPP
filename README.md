# 🧓 GRANDAPP - Aplicación para Adultos Mayores


---

## Equipo de Desarrollo

**Proyecto de Vinculación Empresarial**  
**Facultad de Estudios Superiores Aragón - UNAM**

- **Alan Giovanni Torres Mora**
- **Valeria López Carmona**

---

## Descripción del Proyecto

GRANDAPP es una aplicación móvil desarrollada específicamente para adultos mayores, con el objetivo de facilitar su vida diaria mediante dos funcionalidades principales:

1. **Ejercicios para la Tercera Edad**: Videos guiados de ejercicios adaptados para mejorar la movilidad, flexibilidad y bienestar general.

2. **Sistema de Recordatorios Inteligente**: 
   - Recordatorios por hora para medicamentos
   - Recordatorios por día para tareas y compromisos
   - Notificaciones locales que funcionan sin internet

### Objetivo

Proporcionar una herramienta accesible y fácil de usar que ayude a los adultos mayores a mantener su independencia, seguir sus rutinas de ejercicio y nunca olvidar sus medicamentos o compromisos importantes.

---

## Características Principales

### Módulo de Ejercicios
- Catálogo de ejercicios específicos para adultos mayores
- Videos instructivos paso a paso
- Categorías: Flexibilidad, Cardio, Equilibrio, Relajación
- Interfaz con botones grandes y texto legible
- Indicadores de duración de cada ejercicio

### Módulo de Recordatorios
- **Recordatorios por Hora** (ideal para medicamentos):
  - Configurar múltiples horas al día
  - Notificaciones recurrentes diarias
  - Prioridad alta para no perder alertas
  
- **Recordatorios por Día** (ideal para tareas):
  - Programar recordatorios para fechas específicas
  - Perfecto para citas médicas, eventos sociales
  
- Sistema de notificaciones locales
- Gestión completa: crear, visualizar y eliminar recordatorios
- Funciona sin conexión a internet

### Accesibilidad
- Texto extra grande (mínimo 18-20px)
- Botones grandes (mínimo 60x60px)
- Alto contraste para mejor visibilidad
- Espaciado generoso entre elementos
- Navegación simple e intuitiva
- Notificaciones con sonido y vibración

---

## Tecnologías Utilizadas

### Frontend
- **React Native** - Framework multiplataforma
- **Expo** - Herramientas de desarrollo y distribución
- **React Navigation** - Navegación entre pantallas

### Almacenamiento
- **AsyncStorage** - Base de datos local para recordatorios
- Persistencia de datos sin necesidad de servidor

### Notificaciones
- **expo-notifications** - Sistema de notificaciones locales
- Programación de alertas recurrentes

### UI/UX
- **@expo/vector-icons** - Iconografía clara y reconocible
- Diseño adaptado para adultos mayores

---

## Estructura del Proyecto

```
GRANDAPP/
├── src/
│   ├── screens/
│   │   ├── EjerciciosScreen.js          # Pantalla principal de ejercicios
│   │   ├── RecordatoriosScreen.js       # Lista de recordatorios
│   │   └── AgregarRecordatorioScreen.js # Formulario de recordatorios
│   │
│   ├── components/
│   │   ├── EjercicioCard.js             # Card de ejercicio individual
│   │   ├── RecordatorioItem.js          # Item de recordatorio
│   │   ├── VideoPlayer.js               # Reproductor de videos
│   │   └── BotonGrande.js               # Botón accesible reutilizable
│   │
│   ├── services/
│   │   ├── notificaciones.js            # Lógica de notificaciones
│   │   ├── database.js                  # Operaciones de base de datos
│   │   └── recordatorios.js             # Gestión de recordatorios
│   │
│   ├── navigation/
│   │   └── TabNavigator.js              # Navegación principal
│   │
│   ├── constants/
│   │   ├── colors.js                    # Paleta de colores
│   │   ├── fonts.js                     # Tamaños de fuente
│   │   └── ejerciciosData.js            # Datos de ejercicios
│   │
│   └── utils/
│       └── helpers.js                   # Funciones auxiliares
│
├── App.js                               # Punto de entrada
└── package.json                         # Dependencias
```

---

## Instalación y Configuración

### Requisitos Previos
- Node.js (v14 o superior)
- npm o yarn
- Expo CLI
- Dispositivo físico o emulador Android/iOS

---

## 📖 Guía de Uso

### Para Usuarios

#### Usar el Módulo de Ejercicios
1. Abre la app y ve a la pestaña "Ejercicios"
2. Explora las tarjetas de ejercicios disponibles
3. Toca cualquier ejercicio para ver el video instructivo
4. Sigue las instrucciones del video
5. Cierra el video cuando termines

#### Crear Recordatorio de Medicamento
1. Ve a la pestaña "Recordatorios"
2. Toca el botón verde "➕ Agregar Recordatorio"
3. Selecciona "💊 Medicamento"
4. Escribe el nombre del medicamento (ej: "Pastilla para presión")
5. Selecciona las horas en que debes tomarlo (ej: 8:00, 14:00, 20:00)
6. Toca "Guardar"
7. ¡Listo! Recibirás notificaciones a esas horas todos los días

#### Crear Recordatorio de Tarea
1. Ve a "Recordatorios" → "➕ Agregar Recordatorio"
2. Selecciona "📅 Tarea"
3. Escribe qué deseas recordar (ej: "Cita con el doctor")
4. (La fecha se programa automáticamente)
5. Toca "Guardar"

#### Eliminar un Recordatorio
1. En la lista de recordatorios, toca el ícono de basura 🗑️
2. Confirma que deseas eliminarlo
3. El recordatorio y sus notificaciones se cancelarán

---

## Guía de Diseño

### Paleta de Colores
- **Primario**: `#4A90E2` (Azul claro) - Botones principales
- **Secundario**: `#7ED321` (Verde) - Acciones positivas
- **Alerta**: `#F5A623` (Naranja) - Medicamentos
- **Texto**: `#000000` (Negro) sobre fondo blanco
- **Fondo**: `#FFFFFF` (Blanco)

### Tamaños de Fuente
- **Títulos**: 28px
- **Subtítulos**: 24px
- **Texto normal**: 20px
- **Botones**: 22px
- **Texto pequeño**: 18px

### Principios de Diseño
- Máximo contraste para facilitar lectura
- Botones táctiles de al menos 60x60 píxeles
- Espaciado generoso (mínimo 16px entre elementos)
- Iconografía simple y reconocible
- Sin animaciones complejas que puedan confundir

---

## Sistema de Notificaciones

### Cómo Funcionan?
- Las notificaciones se programan en el sistema operativo del dispositivo
- Funcionan **aunque la app esté cerrada**
- Persisten después de reiniciar el teléfono
- No requieren conexión a internet

### Tipos de Notificaciones
1. **Medicamentos** (Prioridad Alta)
   - Sonido distintivo
   - Vibración
   - Se repiten diariamente a las horas configuradas

2. **Tareas** (Prioridad Normal)
   - Sonido estándar
   - Alerta única en la fecha programada

### Permisos Necesarios
Al abrir la app por primera vez, se solicitarán permisos de notificaciones. Es **fundamental** aceptarlos para que el sistema funcione correctamente.

---

## Contribuciones

Este proyecto fue desarrollado como parte de un programa de vinculación empresarial en la **FES Aragón - UNAM**.

### Agradecimientos
- A la Facultad de Estudios Superiores Aragón por el apoyo institucional
- A los profesores asesores del proyecto
- A la comunidad de adultos mayores que proporcionó retroalimentación valiosa

---

## Licencia

Este proyecto es de uso académico y está desarrollado con fines educativos y de vinculación empresarial.

---

## Contacto

**Facultad de Estudios Superiores Aragón - UNAM**

**Desarrolladores:**
- Alan Giovanni Torres Mora
- Valeria López Carmona

**Proyecto:** Vinculación Empresarial  
**Año:** 2025

---

## Reporte de Problemas

Si encuentras algún error o tienes sugerencias:

1. Describe el problema detalladamente
2. Indica el dispositivo y versión de sistema operativo
3. Proporciona pasos para reproducir el error
4. Incluye capturas de pantalla si es posible

---

## 📚 Recursos Adicionales

### Documentación de Tecnologías
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)

### Referencias de Diseño Accesible
- [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)
- [Material Design - Accessibility](https://material.io/design/usability/accessibility.html)

---

<div align="center">

**Hecho con ❤️ para mejorar la vida de nuestros adultos mayores**

*FES Aragón - UNAM • 2025*

</div>