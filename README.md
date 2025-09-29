# Blog Personal de Jorge Gómez

Un blog personal moderno desarrollado con Next.js, TypeScript y Tailwind CSS. Este proyecto utiliza las últimas tecnologías web para crear una experiencia de usuario excepcional con renderizado estático y componentes React optimizados.

## 🚀 Características

- **Next.js 15** con App Router para renderizado estático
- **TypeScript** para desarrollo type-safe
- **Tailwind CSS** para estilado moderno y responsive
- **ESLint** configurado para mantener código limpio
- **Diseño responsive** optimizado para móviles y desktop
- **Modo oscuro** incluido
- **SEO optimizado** con metadatos dinámicos

## 🛠️ Tecnologías Utilizadas

- **Frontend**: Next.js 15, React 19, TypeScript
- **Estilado**: Tailwind CSS 4
- **Herramientas**: ESLint, PostCSS
- **Utilidades**: gray-matter, remark, date-fns

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd Blog_JorgeGomez
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🎯 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo con Turbopack
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta ESLint para verificar el código
- `npm run type-check` - Verifica los tipos de TypeScript

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── globals.css      # Estilos globales con Tailwind
│   ├── layout.tsx       # Layout principal de la aplicación
│   └── page.tsx         # Página de inicio
├── components/          # Componentes reutilizables (por crear)
├── lib/                # Utilidades y funciones helper (por crear)
└── types/              # Definiciones de tipos TypeScript (por crear)
```

## 🎨 Personalización

### Colores y Temas
Los colores principales están definidos en Tailwind CSS. Puedes personalizar el esquema de colores modificando las clases en los componentes.

### Contenido
- Edita `src/app/page.tsx` para modificar la página de inicio
- Agrega nuevas páginas en `src/app/`
- Crea componentes reutilizables en `src/components/`

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conecta tu repositorio a Vercel
2. Vercel detectará automáticamente Next.js
3. Despliega con un clic

### Otras Plataformas
El proyecto puede desplegarse en cualquier plataforma que soporte Node.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📝 Próximas Características

- [ ] Sistema de blog con Markdown
- [ ] Página de contacto funcional
- [ ] Newsletter subscription
- [ ] Búsqueda de artículos
- [ ] Comentarios
- [ ] Analytics integrado

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Jorge Gómez**
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- LinkedIn: [tu-perfil](https://linkedin.com/in/tu-perfil)
- Email: tu-email@ejemplo.com

---

⭐ Si este proyecto te resulta útil, ¡dale una estrella!
