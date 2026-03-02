import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import BookingContact from './components/BookingContact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [showAdmin, setShowAdmin] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === 'true';
  });

  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar
    const steps = [20, 45, 70, 90, 100];
    const timings = [200, 400, 600, 900, 1200];

    const timers = steps.map((step, i) =>
      setTimeout(() => setProgress(step), timings[i])
    );

    // Hide loading screen after animation completes
    const hideTimer = setTimeout(() => {
      setLoading(false);
    }, 1600);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(hideTimer);
    };
  }, []);

  if (loading) {
    return <LoadingScreen progress={progress} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation onAdminClick={() => setShowAdmin(true)} />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Gallery />
        <BookingContact />
      </main>
      <Footer />
      {showAdmin && <AdminDashboard onClose={() => setShowAdmin(false)} />}
    </div>
  );
}

export default App;
