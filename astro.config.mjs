import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

const adminRouteMap = {
  '/admin/': '/admin/index.html',
  '/admin/beranda': '/admin/beranda.html',
  '/admin/header-footer': '/admin/header-footer.html',
  '/admin/berita': '/admin/berita.html',
  '/admin/berita-form': '/admin/berita-form.html',
  '/admin/galeri': '/admin/galeri.html',
  '/admin/unit': '/admin/unit.html',
  '/admin/tentang': '/admin/tentang.html',
  '/admin/login': '/admin/login.html',
  '/admin/seed': '/admin/seed.html',
};

function adminPrettyUrlsMiddleware(req, res, next) {
  if (req.url) {
    const qIndex = req.url.indexOf('?');
    const pathname = qIndex === -1 ? req.url : req.url.slice(0, qIndex);
    const search = qIndex === -1 ? '' : req.url.slice(qIndex);
    if (pathname === '/admin') {
      res.statusCode = 302;
      res.setHeader('Location', '/admin/' + search);
      res.end();
      return;
    }
    const target = adminRouteMap[pathname];
    if (target) {
      req.url = target + search;
    }
  }
  next();
}

const adminPrettyUrlsPlugin = {
  name: 'admin-pretty-urls',
  configureServer(server) {
    server.middlewares.use(adminPrettyUrlsMiddleware);
  },
  configurePreviewServer(server) {
    server.middlewares.use(adminPrettyUrlsMiddleware);
  },
};

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  devToolbar: {
    enabled: false
  },
  server: {
    port: 4321,
    host: true
  },
  vite: {
    plugins: [adminPrettyUrlsPlugin]
  }
});
