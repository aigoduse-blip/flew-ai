import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import ServiceDetail from './components/ServiceDetail';
import SpecializedSolutions from './components/SpecializedSolutions';
import EnterpriseIntegrations from './components/EnterpriseIntegrations';
import IntegrationsPage from './components/IntegrationsPage';
import Pricing from './components/Pricing';
import AboutUs from './components/AboutUs';
import BlogSection from './components/BlogSection';
import BlogDetail from './components/BlogDetail';
import BlogArchivePage from './components/BlogArchivePage';
import Footer from './components/Footer';
import DemoPage from './components/DemoPage'; 
import ContactPage from './components/ContactPage'; 
import { SERVICES, BLOG_POSTS } from './constants';

type ViewState = 'home' | 'service-detail' | 'blog-detail' | 'blog-archive' | 'demo' | 'contact' | 'integrations-list';

function App() {
  const [view, setView] = useState<ViewState>('home');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Home SEO Restoration
  useEffect(() => {
    if (view === 'home') {
      document.title = 'Flew AI - اتوماسیون هوشمند کسب‌وکار و ترید';
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', 'Flew AI - پلتفرم پیشرو اتوماسیون هوش مصنوعی ایران. ساخت چت‌بات، ایجنت‌های فروش، تحلیلگر ترید و سئو اتوماتیک. افزایش فروش و کاهش هزینه‌ها با تکنولوژی ۲۰۲۵.');
      
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', 'Flew AI - اتوماسیون هوشمند و خلق ثروت با هوش مصنوعی');

      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', 'کسب‌وکارتان را با ایجنت‌های هوشمند Flew AI متحول کنید. ربات‌های فروش، دستیار ترید و اتوماسیون سازمانی.');
    }
  }, [view]);

  const handleNavClick = (sectionId: string) => {
    if (sectionId === 'contact') {
      setView('contact');
      window.scrollTo(0, 0);
      return;
    }
    
    // If we are already on home, just scroll
    if (view === 'home') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If we are on another page, go home first then scroll
      setView('home');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleServiceClick = (id: number) => {
    setSelectedId(id);
    setView('service-detail');
  };

  const handleBlogPostClick = (id: number) => {
    setSelectedId(id);
    setView('blog-detail');
  };

  const goHome = () => {
    setView('home');
    setSelectedId(null);
    window.scrollTo(0, 0);
  };
  
  const goToContact = () => {
    setView('contact');
    window.scrollTo(0, 0);
  };

  const goToArchive = () => {
    setView('blog-archive');
    window.scrollTo(0, 0);
  }

  const renderContent = () => {
    switch (view) {
      case 'demo':
        return <DemoPage onBack={goHome} onOrder={goToContact} />;
      
      case 'contact':
        return <ContactPage onBack={goHome} />;
      
      case 'integrations-list':
        return <IntegrationsPage onBack={goHome} onContact={goToContact} />;
      
      case 'service-detail':
        if (selectedId) {
          const service = SERVICES.find(s => s.id === selectedId);
          return service ? <ServiceDetail service={service} onBack={goHome} onContact={goToContact} /> : <div>Service not found</div>;
        }
        return <div>Service ID missing</div>;

      case 'blog-detail':
        if (selectedId) {
          const post = BLOG_POSTS.find(p => p.id === selectedId);
          return post ? <BlogDetail post={post} onBack={goHome} onArchive={goToArchive} /> : <div>Post not found</div>;
        }
        return <div>Post ID missing</div>;

      case 'blog-archive':
        return <BlogArchivePage onBack={goHome} onPostClick={handleBlogPostClick} />;

      default:
        return (
          <main>
            <Hero onDemoClick={() => { setView('demo'); window.scrollTo(0, 0); }} onContactClick={goToContact} />
            <Services onServiceClick={handleServiceClick} />
            <SpecializedSolutions onContactClick={goToContact} />
            <EnterpriseIntegrations onViewAllClick={() => { setView('integrations-list'); window.scrollTo(0, 0); }} /> 
            <BlogSection onPostClick={handleBlogPostClick} onArchiveClick={goToArchive} />
            <Pricing onPlanClick={goToContact} />
            <AboutUs onJoinClick={goToContact} />
          </main>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-red-500 selection:text-white flex flex-col">
      <Header onNavClick={handleNavClick} />
      <div className="flex-grow">
        {renderContent()}
      </div>
      <Footer onNavClick={handleNavClick} />
    </div>
  );
}

export default App;