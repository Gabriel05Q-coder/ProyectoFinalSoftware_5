import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { DeviceFrameWrapper } from './components/common/DeviceFrameWrapper';
import { DesktopNav } from './components/common/DesktopNav';
import { BottomNav } from './components/common/BottomNav';
import { WelcomeModal } from './components/common/WelcomeModal';
import { NotificationsModal } from './components/common/NotificationsModal';
import { ChatbotWidget } from './components/citizen/ChatbotWidget';
import { FAQModal } from './components/citizen/FAQModal';
import { ReviewsModal } from './components/citizen/ReviewsModal';
import { GlobalSearchModal } from './components/citizen/GlobalSearchModal';
import { CartDrawer } from './components/citizen/CartDrawer';
import { WaterNoticesModal } from './components/citizen/WaterNoticesModal';
import { StreetLightModal } from './components/citizen/StreetLightModal';
import { TransportModal } from './components/citizen/TransportModal';
import { ProceduresModal } from './components/citizen/ProceduresModal';
import { ForgotPasswordModal } from './components/citizen/ForgotPasswordModal';

// Screens
import { WelcomeScreen } from './components/citizen/WelcomeScreen';
import { OptionScreen } from './components/citizen/OptionScreen';
import { LoginScreen } from './components/citizen/LoginScreen';
import { RegisterScreen } from './components/citizen/RegisterScreen';
import { HomeScreen } from './components/citizen/HomeScreen';
import { NewsScreen } from './components/citizen/NewsScreen';
import { MeetingsScreen } from './components/citizen/MeetingsScreen';
import { ServicesScreen } from './components/citizen/ServicesScreen';
import { WasteCollectionScreen } from './components/citizen/WasteCollectionScreen';
import { NewReportScreen } from './components/citizen/NewReportScreen';
import { MyReportsScreen } from './components/citizen/MyReportsScreen';
import { ReportMapScreen } from './components/citizen/ReportMapScreen';
import { ProfileScreen } from './components/citizen/ProfileScreen';
import { AboutUsScreen } from './components/citizen/AboutUsScreen';
import { ContactScreen } from './components/citizen/ContactScreen';
import { EducationalGameScreen } from './components/citizen/EducationalGameScreen';
import { AdminPortal } from './components/admin/AdminPortal';

export const AppContent: React.FC = () => {
  const { currentScreen, setScreen, welcomeModalDismissed } = useApp();

  // Modals state
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(!welcomeModalDismissed);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWaterModalOpen, setIsWaterModalOpen] = useState(false);
  const [isLightModalOpen, setIsLightModalOpen] = useState(false);
  const [isTransportModalOpen, setIsTransportModalOpen] = useState(false);
  const [isProceduresModalOpen, setIsProceduresModalOpen] = useState(false);
  const [isFAQModalOpen, setIsFAQModalOpen] = useState(false);
  const [isReviewsModalOpen, setIsReviewsModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

  // If in Admin Portal
  if (currentScreen === 'admin') {
    return <AdminPortal />;
  }

  // Auth / Onboarding screens without main chrome
  if (currentScreen === 'welcome') {
    return <WelcomeScreen />;
  }
  if (currentScreen === 'option') {
    return <OptionScreen />;
  }
  if (currentScreen === 'login') {
    return (
      <>
        <LoginScreen onForgotPassword={() => setIsForgotPasswordOpen(true)} />
        <ForgotPasswordModal
          isOpen={isForgotPasswordOpen}
          onClose={() => setIsForgotPasswordOpen(false)}
        />
      </>
    );
  }
  if (currentScreen === 'register') {
    return <RegisterScreen />;
  }

  return (
    <DeviceFrameWrapper>
      {/* Desktop Top Navbar on Tablet/PC */}
      <DesktopNav
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onOpenFAQ={() => setIsFAQModalOpen(true)}
      />

      {/* Main Screen Renderer */}
      <div className="flex-1">
        {currentScreen === 'home' && (
          <HomeScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
        {currentScreen === 'news' && (
          <NewsScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
        {currentScreen === 'meetings' && (
          <MeetingsScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
        {currentScreen === 'services' && (
          <ServicesScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            onOpenWaterModal={() => setIsWaterModalOpen(true)}
            onOpenLightModal={() => setIsLightModalOpen(true)}
            onOpenTransportModal={() => setIsTransportModalOpen(true)}
            onOpenProceduresModal={() => setIsProceduresModalOpen(true)}
          />
        )}
        {currentScreen === 'waste' && (
          <WasteCollectionScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
        {currentScreen === 'report_new' && (
          <NewReportScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
        {currentScreen === 'my_reports' && (
          <MyReportsScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
        {currentScreen === 'report_map' && (
          <ReportMapScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
        {currentScreen === 'profile' && (
          <ProfileScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            onOpenFAQ={() => setIsFAQModalOpen(true)}
          />
        )}
        {currentScreen === 'about' && (
          <AboutUsScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
        {currentScreen === 'contact' && (
          <ContactScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
        {currentScreen === 'game' && (
          <EducationalGameScreen
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}
      </div>

      {/* Mobile Bottom Navigation Bar (Figma) */}
      <BottomNav />

      {/* Interactive Global Chatbot Widget (UTP requirement) */}
      <ChatbotWidget />

      {/* Global Modals */}
      <WelcomeModal
        isOpen={isWelcomeOpen}
        onClose={() => setIsWelcomeOpen(false)}
      />

      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      <WaterNoticesModal
        isOpen={isWaterModalOpen}
        onClose={() => setIsWaterModalOpen(false)}
        onReportLeak={() => setScreen('report_new')}
      />

      <StreetLightModal
        isOpen={isLightModalOpen}
        onClose={() => setIsLightModalOpen(false)}
        onReportLight={() => setScreen('report_new')}
      />

      <TransportModal
        isOpen={isTransportModalOpen}
        onClose={() => setIsTransportModalOpen(false)}
      />

      <ProceduresModal
        isOpen={isProceduresModalOpen}
        onClose={() => setIsProceduresModalOpen(false)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <FAQModal
        isOpen={isFAQModalOpen}
        onClose={() => setIsFAQModalOpen(false)}
      />

      <ReviewsModal
        isOpen={isReviewsModalOpen}
        onClose={() => setIsReviewsModalOpen(false)}
      />

      <GlobalSearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
      />

      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
      />
    </DeviceFrameWrapper>
  );
};

export default function App() {
  return <AppContent />;
}
