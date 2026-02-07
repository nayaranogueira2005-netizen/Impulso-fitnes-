
import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './sections/Home';
import Classes from './sections/Classes';
import Schedule from './sections/Schedule';
import Coaches from './sections/Coaches';
import About from './sections/About';
import Location from './sections/Location';
import Contact from './sections/Contact';
import Shop from './sections/Shop';
import Pricing from './sections/Pricing';
import NotificationsPanel from './components/NotificationsPanel';
import ActionForm from './components/ActionForm';
import { Section, Plan, ShopItem, Activity } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  // Modal states
  const [formConfig, setFormConfig] = useState<{
    title: string;
    subtitle: string;
    itemTitle: string;
    itemPrice?: string;
    buttonText: string;
  } | null>(null);

  const handleSelectPlan = (plan: Plan) => {
    setFormConfig({
      title: "INSCRIPCIÓN",
      subtitle: "Únete a la comunidad",
      itemTitle: plan.name,
      itemPrice: plan.price,
      buttonText: "CONFIRMAR ALTA"
    });
  };

  const handleSelectShopItem = (item: ShopItem) => {
    setFormConfig({
      title: "PEDIDO SHOP",
      subtitle: "Equipamiento Impulso",
      itemTitle: item.name,
      itemPrice: item.price,
      buttonText: "REALIZAR PEDIDO"
    });
  };

  const handleSelectActivity = (activity: Activity) => {
    setFormConfig({
      title: "RESERVA CLASE",
      subtitle: "Entrenamiento dirigido",
      itemTitle: activity.name,
      buttonText: "RESERVAR PLAZA"
    });
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home': return <Home onNavigate={setActiveSection} />;
      case 'classes': return <Classes onSelectActivity={handleSelectActivity} />;
      case 'schedule': return <Schedule />;
      case 'coaches': return <Coaches />;
      case 'about': return <About />;
      case 'location': return <Location />;
      case 'contact': return <Contact />;
      case 'shop': return <Shop onSelectItem={handleSelectShopItem} />;
      case 'pricing': return <Pricing onSelectPlan={handleSelectPlan} />;
      default: return <Home onNavigate={setActiveSection} />;
    }
  };

  return (
    <>
      <Layout 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
      >
        {renderSection()}
      </Layout>
      
      <NotificationsPanel 
        isOpen={isNotificationsOpen} 
        onClose={() => setIsNotificationsOpen(false)} 
      />

      {formConfig && (
        <ActionForm 
          {...formConfig} 
          onClose={() => setFormConfig(null)} 
        />
      )}
    </>
  );
};

export default App;
