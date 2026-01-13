# 📝 Sistema de Tipografía Responsive

Este proyecto utiliza un sistema de tipografía completamente responsive que se adapta automáticamente a todos los tamaños de dispositivos móviles.

## 🎯 Características

- ✅ **Escalado fluido** usando `clamp()` - Los textos se adaptan suavemente entre dispositivos
- ✅ **Sin media queries** - Funcionamiento automático en todos los tamaños
- ✅ **Legibilidad optimizada** - Tamaños mínimos y máximos garantizados
- ✅ **Line-height apropiado** - Espaciado de línea optimizado por tamaño

## 📐 Componente Typography

### Uso Básico

```jsx
import Typography from './components/ui/Typography';

// Headings
<Typography variant="h1">Título Principal</Typography>
<Typography variant="h2">Subtítulo</Typography>
<Typography variant="h3">Sección</Typography>
<Typography variant="h4">Subsección</Typography>

// Body Text
<Typography variant="body1">Texto normal grande</Typography>
<Typography variant="body2">Texto normal pequeño</Typography>
<Typography variant="caption">Texto de caption</Typography>
<Typography variant="button">Texto de botón</Typography>
```

### Tamaños por Variante

| Variante  | Tamaño Mínimo   | Tamaño Máximo   | Peso | Uso                 |
| --------- | --------------- | --------------- | ---- | ------------------- |
| `h1`      | 24px (1.5rem)   | 32px (2rem)     | 700  | Títulos principales |
| `h2`      | 20px (1.25rem)  | 28px (1.75rem)  | 700  | Subtítulos          |
| `h3`      | 18px (1.125rem) | 24px (1.5rem)   | 600  | Secciones           |
| `h4`      | 16px (1rem)     | 20px (1.25rem)  | 600  | Subsecciones        |
| `body1`   | 14px (0.875rem) | 16px (1rem)     | 400  | Texto principal     |
| `body2`   | 12px (0.75rem)  | 14px (0.875rem) | 400  | Texto secundario    |
| `caption` | 10px (0.625rem) | 12px (0.75rem)  | 400  | Captions y notas    |
| `button`  | 14px (0.875rem) | 16px (1rem)     | 500  | Texto de botones    |

## 🎨 Clases de Utilidad CSS

### Clases de Texto Responsive

Estas clases se pueden usar directamente en cualquier elemento:

```jsx
// Tamaños de texto
<div className="text-responsive-xs">Texto extra pequeño</div>
<div className="text-responsive-sm">Texto pequeño</div>
<div className="text-responsive-base">Texto base</div>
<div className="text-responsive-lg">Texto grande</div>
<div className="text-responsive-xl">Texto extra grande</div>
<div className="text-responsive-2xl">Texto 2XL</div>
<div className="text-responsive-3xl">Texto 3XL</div>
```

### Clases de Headings

```jsx
<h1 className="heading-1">Título 1</h1>
<h2 className="heading-2">Título 2</h2>
<h3 className="heading-3">Título 3</h3>
<h4 className="heading-4">Título 4</h4>
```

### Clases de Body

```jsx
<p className="body-large">Texto de cuerpo grande</p>
<p className="body-normal">Texto de cuerpo normal</p>
<p className="body-small">Texto de cuerpo pequeño</p>
```

## 📱 Tabla de Tamaños Responsive

### Clases de Utilidad

| Clase                   | Mínimo | Máximo | Line Height |
| ----------------------- | ------ | ------ | ----------- |
| `.text-responsive-xs`   | 10px   | 12px   | 1.4         |
| `.text-responsive-sm`   | 12px   | 14px   | 1.5         |
| `.text-responsive-base` | 14px   | 16px   | 1.5         |
| `.text-responsive-lg`   | 16px   | 20px   | 1.4         |
| `.text-responsive-xl`   | 18px   | 24px   | 1.4         |
| `.text-responsive-2xl`  | 20px   | 28px   | 1.3         |
| `.text-responsive-3xl`  | 24px   | 32px   | 1.2         |

### Elementos HTML

| Elemento | Tamaño                           | Peso | Line Height |
| -------- | -------------------------------- | ---- | ----------- |
| `h1`     | clamp(1.5rem, 5vw, 2rem)         | 700  | 1.2         |
| `h2`     | clamp(1.25rem, 4vw, 1.75rem)     | 700  | 1.3         |
| `h3`     | clamp(1.125rem, 3.5vw, 1.5rem)   | 600  | 1.4         |
| `h4`     | clamp(1rem, 3vw, 1.25rem)        | 600  | 1.4         |
| `h5`     | clamp(0.875rem, 2.5vw, 1.125rem) | 600  | 1.4         |
| `h6`     | clamp(0.75rem, 2vw, 1rem)        | 600  | 1.4         |
| `p`      | clamp(0.875rem, 2.5vw, 1rem)     | 400  | 1.5         |
| `small`  | clamp(0.625rem, 1.8vw, 0.75rem)  | 400  | 1.4         |

## 💡 Ejemplos de Uso

### Ejemplo 1: Card con Título y Descripción

```jsx
<Card>
  <Typography variant="h3" className="text-[#2F4156] mb-2">
    Próxima Reservación
  </Typography>
  <Typography variant="body2" className="text-gray-500">
    No cuentas con ninguna reservación
  </Typography>
</Card>
```

### Ejemplo 2: Botón con Texto Responsive

```jsx
<button className="text-responsive-base font-medium">Reserva clase</button>
```

### Ejemplo 3: Combinando con Tailwind

```jsx
<Typography variant="h2" className="text-[#2F4156] mb-4">
  Mi cuenta
</Typography>
```

### Ejemplo 4: Texto con Estilo Inline

```jsx
<Typography variant="body1" style={{ color: "#2F4156", marginBottom: "1rem" }}>
  Contenido del texto
</Typography>
```

## 🎯 Mejores Prácticas

### ✅ Hacer

1. **Usar el componente Typography** para texto estructurado
2. **Usar clases de utilidad** para casos específicos
3. **Mantener consistencia** usando las variantes definidas
4. **Probar en múltiples dispositivos** para verificar legibilidad

### ❌ Evitar

1. **No usar tamaños fijos** (ej: `text-[14px]`)
2. **No crear nuevos tamaños** sin documentar
3. **No mezclar sistemas** (usa uno u otro consistentemente)
4. **No ignorar line-height** - afecta la legibilidad

## 📊 Soporte de Dispositivos

El sistema está optimizado para:

- 📱 **iPhone SE** (320px) - Tamaños mínimos
- 📱 **iPhone 12/13 mini** (375px) - Tamaños intermedios
- 📱 **iPhone 12/13/14** (390px) - Tamaños estándar
- 📱 **iPhone Plus** (414px) - Tamaños grandes
- 📱 **iPhone Pro Max** (428px+) - Tamaños máximos

## 🔧 Personalización

### Modificar Tamaños

Para ajustar los tamaños, edita:

1. **Componente Typography**: `src/components/ui/Typography.jsx`
2. **Clases CSS**: `src/responsive.css`

### Ejemplo de Personalización

```css
/* En responsive.css */
.text-custom-size {
  font-size: clamp(0.8rem, 2.2vw, 0.95rem) !important;
  line-height: 1.45;
}
```

## 🧪 Testing

Para verificar que los textos se ven bien:

1. Abre DevTools (F12)
2. Activa el modo responsive
3. Prueba estos tamaños:
   - 320px (iPhone SE)
   - 375px (iPhone 12 mini)
   - 390px (iPhone 12/13/14)
   - 414px (iPhone Plus)
   - 428px (iPhone Pro Max)

## 📚 Recursos

- [CSS clamp() - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp)
- [Fluid Typography](https://css-tricks.com/snippets/css/fluid-typography/)
- [Responsive Typography](https://web.dev/responsive-web-design-basics/#typography)

---

**Nota**: Todos los tamaños de texto en este proyecto ahora escalan automáticamente. No necesitas agregar media queries para diferentes dispositivos.
