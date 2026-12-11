/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Layout, type PageRoute } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ExploreDishesPage } from './pages/ExploreDishesPage';
import { DishDetailPage } from './pages/DishDetailPage';
import { CulturePage } from './pages/CulturePage';

function parseHashToRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash || hash === 'trang-chu') {
    return { page: 'home' };
  }
  if (hash === 'mon-an') {
    return { page: 'dishes' };
  }
  if (hash === 'van-hoa') {
    return { page: 'culture' };
  }
  if (hash.startsWith('chi-tiet/')) {
    const slug = hash.slice('chi-tiet/'.length) || 'bun-bo-hue';
    return { page: 'detail', slug };
  }
  return { page: 'home' };
}

function routeToHash(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/trang-chu';
    case 'dishes':
      return '#/mon-an';
    case 'culture':
      return '#/van-hoa';
    case 'detail':
      return `#/chi-tiet/${route.slug}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashToRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    switch (route.page) {
      case 'home':
        document.title = 'Trang Chủ — Ẩm Thực Huế';
        break;
      case 'dishes':
        document.title = 'Khám Phá Món Ăn — Ẩm Thực Huế';
        break;
      case 'culture':
        document.title = 'Văn Hóa Ẩm Thực Huế';
        break;
      case 'detail':
        document.title = 'Chi Tiết Món Ăn — Ẩm Thực Huế';
        break;
    }
  }, [route]);

  const navigate = (nextRoute: PageRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <Layout currentRoute={route} onNavigate={navigate}>
      {route.page === 'home' && <HomePage onNavigate={navigate} />}
      {route.page === 'dishes' && <ExploreDishesPage onNavigate={navigate} />}
      {route.page === 'detail' && (
        <DishDetailPage slug={route.slug} onNavigate={navigate} />
      )}
      {route.page === 'culture' && <CulturePage onNavigate={navigate} />}
    </Layout>
  );
}
