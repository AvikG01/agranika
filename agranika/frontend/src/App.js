import React, { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import { SponsorProvider } from "./context/SponsorContext";
import { useNavigation } from "./hooks/useNavigation";
import { RouteGuard } from "./security/RouteGuard";

// Layout & Common
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { CarbonFootprintDisplay } from "./components/CarbonFootprint";
import { Toast } from "./components/common/Toast";

// Pages & Portals
import { HomePage } from "./components/pages/HomePage";
import { PillarsPage } from "./components/pages/PillarsPage";
import { ChildrenDirectory } from "./components/pages/ChildrenDirectory";
import { SponsorPortal } from "./components/pages/SponsorPortal";
import { DonatePortal } from "./components/pages/DonatePortal";
import { UserProfile } from "./components/pages/UserProfile";
import { VolunteerPortal } from "./components/pages/VolunteerPortal";
import { ContactPortal } from "./components/pages/ContactPortal";
import { AdminConsole } from "./components/pages/AdminConsole";
import { AuthModal } from "./components/pages/AuthModal";

function LuminaApp() {
  const { currentPage, pageParams, navigateTo } = useNavigation();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (toastObj) => {
    setToast(toastObj);
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage navigateTo={navigateTo} onOpenAuth={() => setAuthModalOpen(true)} />;
      case "pillars":
        return <PillarsPage navigateTo={navigateTo} />;
      case "children":
        return (
          <ChildrenDirectory
            navigateTo={navigateTo}
            onSelectScholar={(child) => navigateTo("sponsor", { scholarName: child.name })}
          />
        );
      case "sponsor":
        return (
          <RouteGuard routeKey="sponsor" onOpenAuth={() => setAuthModalOpen(true)} navigateTo={navigateTo}>
            <SponsorPortal pageParams={pageParams} onOpenAuth={() => setAuthModalOpen(true)} showToast={showToast} />
          </RouteGuard>
        );
      case "donate":
        return (
          <RouteGuard routeKey="donate" onOpenAuth={() => setAuthModalOpen(true)} navigateTo={navigateTo}>
            <DonatePortal pageParams={pageParams} onOpenAuth={() => setAuthModalOpen(true)} showToast={showToast} />
          </RouteGuard>
        );
      case "profile":
        return (
          <RouteGuard routeKey="profile" onOpenAuth={() => setAuthModalOpen(true)} navigateTo={navigateTo}>
            <UserProfile navigateTo={navigateTo} showToast={showToast} />
          </RouteGuard>
        );
      case "volunteer":
        return (
          <RouteGuard routeKey="volunteer" onOpenAuth={() => setAuthModalOpen(true)} navigateTo={navigateTo}>
            <VolunteerPortal onOpenAuth={() => setAuthModalOpen(true)} showToast={showToast} />
          </RouteGuard>
        );
      case "contact":
        return (
          <RouteGuard routeKey="contact" onOpenAuth={() => setAuthModalOpen(true)} navigateTo={navigateTo}>
            <ContactPortal onOpenAuth={() => setAuthModalOpen(true)} showToast={showToast} />
          </RouteGuard>
        );
      case "admin":
        return (
          <RouteGuard routeKey="admin" onOpenAuth={() => setAuthModalOpen(true)} navigateTo={navigateTo}>
            <AdminConsole navigateTo={navigateTo} showToast={showToast} />
          </RouteGuard>
        );
      default:
        return <HomePage navigateTo={navigateTo} onOpenAuth={() => setAuthModalOpen(true)} />;
    }
  };

  return (
    <div className="lumina-application-root" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header
        currentPage={currentPage}
        navigateTo={navigateTo}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <main style={{ flex: 1 }}>
        {renderActivePage()}
      </main>

      <Footer navigateTo={navigateTo} />
      <CarbonFootprintDisplay />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => {
          showToast({ type: "success", message: "Patron identity verified successfully." });
          setAuthModalOpen(false);
        }}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SponsorProvider>
        <LuminaApp />
      </SponsorProvider>
    </AuthProvider>
  );
}
