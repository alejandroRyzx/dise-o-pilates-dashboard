# 🔐 Configurar Google Login para Localhost

## Problema

Google OAuth no funciona en `localhost` porque el dominio no está autorizado en Firebase.

## ✅ Solución Paso a Paso

### Opción 1: Configurar Firebase Console (Recomendado)

1. **Abre Firebase Console**

   - Ve a: https://console.firebase.google.com/
   - Inicia sesión con tu cuenta de Google

2. **Selecciona tu proyecto**

   - Busca y selecciona: `pilatesweb-3d814`

3. **Ve a Authentication**

   - En el menú lateral, haz clic en **"Authentication"**
   - Luego haz clic en la pestaña **"Sign-in method"**

4. **Configura Google Provider**

   - Busca **"Google"** en la lista de proveedores
   - Haz clic en el ícono de lápiz (editar)

5. **Agrega localhost a dominios autorizados**

   - Desplázate hacia abajo hasta la sección **"Authorized domains"**
   - Haz clic en **"Add domain"**
   - Escribe: `localhost`
   - Haz clic en **"Add"**
   - Guarda los cambios

6. **Verifica la configuración**
   - Asegúrate de que `localhost` aparezca en la lista de dominios autorizados
   - También verifica que `pilatesweb-3d814.firebaseapp.com` esté en la lista

### Opción 2: Usar un Túnel (Alternativa)

Si no quieres modificar Firebase, puedes usar un túnel para exponer tu aplicación con un dominio HTTPS:

#### Usando Cloudflare Tunnel (Gratis)

```bash
# Instalar cloudflared
brew install cloudflare/cloudflare/cloudflared

# Crear túnel
cloudflared tunnel --url http://localhost:5174
```

Esto te dará una URL como `https://random-name.trycloudflare.com` que puedes usar para probar Google Login.

#### Usando ngrok (Alternativa)

```bash
# Instalar ngrok
brew install ngrok

# Crear túnel
ngrok http 5174
```

## 🧪 Probar la Configuración

Después de configurar Firebase:

1. Recarga la página de login: http://localhost:5174/login
2. Haz clic en **"Continuar con Google"**
3. Deberías ver la ventana de Google para seleccionar tu cuenta
4. Después de iniciar sesión, serás redirigido a la página principal

## 🐛 Solución de Problemas

### Error: "auth/unauthorized-domain"

- **Causa**: `localhost` no está en los dominios autorizados de Firebase
- **Solución**: Sigue los pasos de la Opción 1 arriba

### Error: "auth/popup-blocked"

- **Causa**: El navegador bloqueó la ventana emergente
- **Solución**: Permite ventanas emergentes para `localhost` en tu navegador

### Error: "auth/cancelled-popup-request"

- **Causa**: Se abrió otra ventana de login antes de que se cerrara la anterior
- **Solución**: Espera a que se complete el proceso de login

## 📝 Notas Importantes

- **Localhost vs 127.0.0.1**: Firebase trata estos como dominios diferentes. Si usas `127.0.0.1`, también debes agregarlo a los dominios autorizados.
- **Puerto**: No necesitas especificar el puerto (5174) en Firebase, solo el dominio base.
- **HTTPS**: Para producción, siempre usa HTTPS. Firebase requiere HTTPS para todos los dominios excepto `localhost`.

## 🚀 Para Producción

Cuando despliegues tu aplicación:

1. Agrega tu dominio de producción a los dominios autorizados en Firebase
2. Asegúrate de que tu dominio use HTTPS
3. Actualiza la configuración de Firebase si es necesario

## 💡 Alternativa: Continuar como Invitado

Mientras configuras Firebase, puedes usar el botón **"Continuar como invitado"** para probar la aplicación sin autenticación.
