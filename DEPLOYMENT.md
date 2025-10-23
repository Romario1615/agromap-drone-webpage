# Guía de Despliegue - AgroMap

## Preparación Pre-Despliegue

### 1. Configurar Supabase

1. Crear cuenta en [Supabase](https://supabase.com)
2. Crear nuevo proyecto
3. En el SQL Editor, ejecutar el schema:
   ```sql
   -- Copiar y pegar el contenido de supabase-schema.sql
   ```
4. Obtener credenciales en **Project Settings > API**:
   - Project URL
   - Anon/Public key

### 2. Preparar Repositorio Git

```bash
# Inicializar repositorio (si no existe)
git init

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "Initial commit - AgroMap website ready for deployment"

# Crear repositorio en GitHub y conectar
git remote add origin https://github.com/tu-usuario/tu-repo.git
git branch -M main
git push -u origin main
```

## Despliegue en Vercel

### Opción 1: Desde la Web de Vercel

1. Ir a [vercel.com](https://vercel.com) y hacer login
2. Click en **"Add New Project"**
3. Importar tu repositorio de GitHub
4. Configurar el proyecto:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build` (auto-detectado)
   - **Output Directory**: `.next` (auto-detectado)

5. Agregar Variables de Entorno:
   ```
   NEXT_PUBLIC_SUPABASE_URL = tu_url_de_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY = tu_anon_key_de_supabase
   ```

6. Click en **"Deploy"**

### Opción 2: Desde la CLI de Vercel

```bash
# Instalar Vercel CLI globalmente
npm i -g vercel

# Login en Vercel
vercel login

# Desplegar
vercel

# Seguir los prompts:
# - Set up and deploy? Y
# - Which scope? Selecciona tu cuenta
# - Link to existing project? N
# - Project name? agromap-drone-webpage
# - Directory? ./
# - Modify settings? N

# Agregar variables de entorno
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY

# Desplegar a producción
vercel --prod
```

## Post-Despliegue

### Verificar Funcionalidad

1. **Navegación**: Todas las páginas deben cargar correctamente
2. **Formulario de Contacto**:
   - Llenar formulario
   - Verificar que se guarde en Supabase
   - Revisar tabla `clientes` en Supabase Dashboard

3. **Responsive Design**: Probar en móvil, tablet y desktop

4. **Performance**:
   - Lighthouse score en Chrome DevTools
   - Objetivo: >90 en Performance, Accessibility, Best Practices, SEO

### Configurar Dominio Personalizado (Opcional)

1. En Vercel Dashboard > Project > Settings > Domains
2. Agregar tu dominio
3. Configurar DNS según instrucciones de Vercel

### Monitoreo

- **Vercel Analytics**: Revisar métricas en el dashboard
- **Supabase**: Monitorear uso de base de datos
- **Error Tracking**: Revisar logs en Vercel

## Actualizaciones Futuras

```bash
# Hacer cambios en el código
git add .
git commit -m "Descripción de los cambios"
git push origin main

# Vercel desplegará automáticamente
```

## Troubleshooting

### Error: "SUPABASE_URL is not defined"
- Verificar que las variables de entorno estén configuradas en Vercel
- Verificar que comiencen con `NEXT_PUBLIC_`

### Error 500 en formulario de contacto
- Verificar credenciales de Supabase
- Revisar logs en Vercel Dashboard
- Verificar que la tabla `clientes` exista en Supabase

### Imágenes no cargan
- Verificar que estén en la carpeta `/public`
- Usar rutas absolutas: `/imagen.jpg` en lugar de `imagen.jpg`

## Soporte

Para problemas técnicos:
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Supabase Docs: https://supabase.com/docs
