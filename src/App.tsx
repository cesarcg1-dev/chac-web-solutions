/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { ServicesView } from './components/ServicesView';
import { SolutionsView } from './components/SolutionsView';
import { ProjectsView } from './components/ProjectsView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { BrandKitDrawer } from './components/BrandKitDrawer';
import { ViewId } from './data/studioData';

const VALID_VIEWS: ViewId[] = [
  'inicio',
  'servicios',
  'soluciones',
  'proyectos',
  'nosotros',
  'contacto',
];

function getInitialView(): ViewId {
  const raw = window.location.hash.replace('#', '') as ViewId;
  return VALID_VIEWS.includes(raw) ? raw : 'inicio';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(getInitialView);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [brandKitOpen, setBrandKitOpen] = useState(false);

  const navigateTo = useCallback((view: ViewId) => {
    setActiveView(view);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, '', `#${view}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = window.location.hash.replace('#', '') as ViewId;
      if (VALID_VIEWS.includes(next)) {
        setActiveView(next);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleRequestServiceInfo = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigateTo('contacto');
  };

  const handleRequestSimilarProject = (projectName: string) => {
    setSelectedProjectId(null);
    setPreselectedService(`Proyecto similar a ${projectName}`);
    navigateTo('contacto');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E8] text-[#292725]">
      <Navbar activeView={activeView} onNavigate={navigateTo} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeView === 'inicio' && (
              <HomeView
                onNavigate={navigateTo}
                onSelectProject={(id) => setSelectedProjectId(id)}
              />
            )}
            {activeView === 'servicios' && (
              <ServicesView onRequestServiceInfo={handleRequestServiceInfo} />
            )}
            {activeView === 'soluciones' && (
              <SolutionsView onRequestSolution={handleRequestServiceInfo} />
            )}
            {activeView === 'proyectos' && (
              <ProjectsView onSelectProject={(id) => setSelectedProjectId(id)} />
            )}
            {activeView === 'nosotros' && (
              <AboutView
                onNavigate={navigateTo}
                onOpenBrandKit={() => setBrandKitOpen(true)}
              />
            )}
            {activeView === 'contacto' && (
              <ContactView preselectedService={preselectedService} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenBrandKit={() => setBrandKitOpen(true)}
      />

      <ProjectModal
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
        onRequestSimilar={handleRequestSimilarProject}
      />

      <BrandKitDrawer
        open={brandKitOpen}
        onClose={() => setBrandKitOpen(false)}
      />
    </div>
  );
}
