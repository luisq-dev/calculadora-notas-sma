# Calculadora SMA

Aplicación web y móvil para calcular la nota definitiva de asignaturas según el sistema de evaluación de la Universidad de Unicartagena.

## Características

- **Calculadora de notas** — Calcula la nota definitiva a partir de 3 cortes y un parcial final
- **¿Cuánto necesito?** — Calcula la nota mínima que necesitas sacar en el parcial para alcanzar una nota objetivo
- **Historial** — Guarda automáticamente todos los cálculos realizados
- **Compartir** — Comparte los resultados por redes sociales o copia al portapapeles
- **Tema claro/oscuro** — Cambia entre modo claro, oscuro y automático
- **Nombre de asignatura** — Etiqueta cada cálculo con el nombre de la materia

## Tecnologías

- [Expo SDK 56](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Native Paper](https://reactnativepaper.com/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)

## Requisitos

- [Node.js](https://nodejs.org/) >= 18
- [pnpm](https://pnpm.io/) >= 9

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/calculadora-sma.git
cd calculadora-sma

# Instalar dependencias
pnpm install

# Iniciar en desarrollo
pnpm start
```

## Scripts

| Comando | Descripción |
|---------|-------------|
| `pnpm start` | Inicia el servidor de desarrollo |
| `pnpm web` | Abre solo la versión web |
| `pnpm android` | Abre en emulador Android |
| `pnpm ios` | Abre en simulador iOS |
| `pnpm build:web` | Genera la build estática para producción |

## Estructura del proyecto

```
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx        # Pantalla "¿Cuánto necesito?"
│   │   ├── calculator.tsx   # Pantalla Calculadora
│   │   ├── history.tsx      # Pantalla Historial
│   │   ├── about.tsx        # Pantalla Acerca de
│   │   └── _layout.tsx      # Layout de navegación por tabs
│   └── _layout.tsx          # Layout raíz
├── components/
│   ├── AppLogo.tsx          # Logo de la app
│   ├── HistoryItem.tsx      # Tarjeta de historial
│   ├── InputField.tsx       # Campo de entrada reutilizable
│   └── ResultCard.tsx       # Tarjeta de resultado
├── constants/
│   └── layout.ts            # Espaciados, fuentes y constantes de diseño
├── hooks/
│   └── useThemeMode.ts      # Hook para gestionar tema claro/oscuro
├── theme/
│   └── colors.ts            # Paleta de colores por tema
├── utils/
│   ├── calculations.ts      # Lógica de cálculo de notas
│   ├── share.ts             # Utilidad de compartir (nativo + web)
│   ├── storage.ts           # Persistencia con AsyncStorage
│   └── validation.ts        # Esquemas de validación con Zod
└── assets/                  # Imágenes y recursos estáticos
```

## Sistema de evaluación

| Componente | Ponderación |
|------------|-------------|
| Primer Corte | 20% |
| Segundo Corte | 20% |
| Tercer Corte | 20% |
| Parcial Final | 40% |

**Fórmula:** `Nota = (C1 + C2 + C3) × 0.20 + Parcial × 0.40`

## Despliegue

### Web (Vercel)

```bash
pnpm build:web
```

La carpeta `dist/` se puede desplegar directamente en [Vercel](https://vercel.com).

### Móvil (EAS Build)

```bash
npx eas build --platform android
npx eas build --platform ios
```

## Licencia

MIT
