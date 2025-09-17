import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import AuthModals from "@/components/AuthModals";
import { 
  Camera, 
  MapPin, 
  Bell, 
  Shield, 
  Smartphone, 
  CheckSquare,
  Menu,
  X
} from "lucide-react";

export default function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  const handleLogin = () => {
    setLoginOpen(true);
  };

  const handleRegister = () => {
    setRegisterOpen(true);
  };

  const handleSwitchToRegister = () => {
    setLoginOpen(false);
    setRegisterOpen(true);
  };

  const handleSwitchToLogin = () => {
    setRegisterOpen(false);
    setLoginOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3" data-testid="logo">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center carved-border">
                <span className="text-primary-foreground font-bold text-lg font-serif">S</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary font-serif">SiAdu</h1>
                <p className="text-xs text-muted-foreground">Sistem Pengaduan</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('home')} 
                className="text-foreground hover:text-primary transition-colors"
                data-testid="nav-home"
              >
                Beranda
              </button>
              <button 
                onClick={() => scrollToSection('features')} 
                className="text-foreground hover:text-primary transition-colors"
                data-testid="nav-features"
              >
                Fitur
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')} 
                className="text-foreground hover:text-primary transition-colors"
                data-testid="nav-how-it-works"
              >
                Cara Kerja
              </button>
              <div className="flex items-center space-x-3">
                <Button 
                  variant="outline" 
                  onClick={handleLogin}
                  data-testid="button-login"
                  className="px-4 py-2 text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Masuk
                </Button>
                <Button 
                  onClick={handleRegister}
                  data-testid="button-register"
                  className="px-4 py-2 bg-primary text-primary-foreground hover:bg-secondary"
                >
                  Daftar
                </Button>
              </div>
            </div>
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border" data-testid="mobile-menu">
            <div className="px-4 py-4 space-y-3">
              <button 
                onClick={() => {scrollToSection('home'); setMobileMenuOpen(false);}} 
                className="block w-full text-left text-foreground hover:text-primary"
                data-testid="mobile-nav-home"
              >
                Beranda
              </button>
              <button 
                onClick={() => {scrollToSection('features'); setMobileMenuOpen(false);}} 
                className="block w-full text-left text-foreground hover:text-primary"
                data-testid="mobile-nav-features"
              >
                Fitur
              </button>
              <button 
                onClick={() => {scrollToSection('how-it-works'); setMobileMenuOpen(false);}} 
                className="block w-full text-left text-foreground hover:text-primary"
                data-testid="mobile-nav-how-it-works"
              >
                Cara Kerja
              </button>
              <div className="flex space-x-3 pt-3">
                <Button 
                  variant="outline" 
                  onClick={handleLogin}
                  className="flex-1 text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                  data-testid="mobile-button-login"
                >
                  Masuk
                </Button>
                <Button 
                  onClick={handleRegister}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-secondary"
                  data-testid="mobile-button-register"
                >
                  Daftar
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 ukir-pattern"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl lg:text-6xl font-bold text-primary font-serif leading-tight" data-testid="hero-title">
                  Laporkan Kerusakan Jalan dengan 
                  <span className="text-accent"> SiAdu</span>
                </h1>
                <p className="text-xl text-muted-foreground mt-6 leading-relaxed" data-testid="hero-description">
                  Sistem pengaduan masyarakat modern dengan sentuhan seni ukir tradisional Indonesia. 
                  Wujudkan jalan yang lebih baik untuk Indonesia.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleLogin}
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-secondary carved-border"
                  data-testid="button-create-report"
                >
                  <Camera className="mr-2 h-5 w-5" />
                  Buat Laporan
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => scrollToSection('features')}
                  className="px-8 py-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  data-testid="button-learn-more"
                >
                  <Shield className="mr-2 h-5 w-5" />
                  Pelajari Lebih Lanjut
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary" data-testid="stat-total-reports">1,247</div>
                  <div className="text-sm text-muted-foreground">Laporan Total</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary" data-testid="stat-resolved-reports">892</div>
                  <div className="text-sm text-muted-foreground">Diselesaikan</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary" data-testid="stat-avg-response">2.3</div>
                  <div className="text-sm text-muted-foreground">Hari Rata-rata</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop&crop=center" 
                alt="Indonesian street scene" 
                className="rounded-2xl shadow-2xl carved-border w-full h-auto"
                data-testid="hero-image"
              />
              
              {/* Floating feature cards */}
              <Card className="absolute -top-4 -left-4 shadow-lg carved-border" data-testid="feature-card-location">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Lokasi Real-time</div>
                      <div className="text-xs text-muted-foreground">GPS Terintegrasi</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="absolute -bottom-4 -right-4 shadow-lg carved-border" data-testid="feature-card-response">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                      <Bell className="h-5 w-5 text-secondary-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Respon Cepat</div>
                      <div className="text-xs text-muted-foreground">24/7 Monitoring</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-card wood-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary font-serif mb-4" data-testid="features-title">
              Fitur Unggulan SiAdu
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="features-description">
              Dilengkapi dengan teknologi modern dan desain yang terinspirasi dari kearifan lokal Indonesia
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="p-8 hover:shadow-lg transition-shadow carved-border" data-testid="feature-upload-photo">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
                  <Camera className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Upload Foto Kerusakan</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Dokumentasikan kerusakan jalan dengan foto berkualitas tinggi untuk mempercepat proses verifikasi dan perbaikan.
                </p>
              </CardContent>
            </Card>
            
            {/* Feature 2 */}
            <Card className="p-8 hover:shadow-lg transition-shadow carved-border" data-testid="feature-realtime-location">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6">
                  <MapPin className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Lokasi Real-time</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sistem GPS terintegrasi untuk menentukan lokasi kerusakan dengan akurat dan memudahkan tim perbaikan.
                </p>
              </CardContent>
            </Card>
            
            {/* Feature 3 */}
            <Card className="p-8 hover:shadow-lg transition-shadow carved-border" data-testid="feature-priority-management">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-6">
                  <CheckSquare className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Manajemen Prioritas</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Admin dapat menentukan skala prioritas perbaikan berdasarkan tingkat kerusakan dan dampaknya.
                </p>
              </CardContent>
            </Card>
            
            {/* Feature 4 */}
            <Card className="p-8 hover:shadow-lg transition-shadow carved-border" data-testid="feature-status-notifications">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
                  <Bell className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Notifikasi Status</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Dapatkan update real-time tentang status laporan Anda, dari proses verifikasi hingga selesai diperbaiki.
                </p>
              </CardContent>
            </Card>
            
            {/* Feature 5 */}
            <Card className="p-8 hover:shadow-lg transition-shadow carved-border" data-testid="feature-data-security">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Keamanan Data</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sistem keamanan berlapis untuk melindungi data pribadi dan laporan dengan enkripsi tingkat tinggi.
                </p>
              </CardContent>
            </Card>
            
            {/* Feature 6 */}
            <Card className="p-8 hover:shadow-lg transition-shadow carved-border" data-testid="feature-mobile-responsive">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-6">
                  <Smartphone className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Responsif Mobile</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Akses mudah dari berbagai perangkat dengan desain responsif yang optimal untuk smartphone dan tablet.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary font-serif mb-4" data-testid="how-it-works-title">
              Cara Kerja SiAdu
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="how-it-works-description">
              Proses yang sederhana dan efisien untuk melaporkan dan menangani kerusakan infrastruktur jalan
            </p>
          </div>
          
          {/* For Citizens */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-primary font-serif mb-8 text-center" data-testid="citizens-section-title">
              Untuk Masyarakat
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center" data-testid="citizen-step-1">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 carved-border">
                  <span className="text-2xl font-bold text-primary-foreground">1</span>
                </div>
                <h4 className="text-lg font-semibold mb-3">Daftar & Masuk</h4>
                <p className="text-muted-foreground">Buat akun atau masuk ke sistem SiAdu dengan data yang valid</p>
              </div>
              
              <div className="text-center" data-testid="citizen-step-2">
                <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 carved-border">
                  <span className="text-2xl font-bold text-accent-foreground">2</span>
                </div>
                <h4 className="text-lg font-semibold mb-3">Buat Laporan</h4>
                <p className="text-muted-foreground">Isi form laporan dengan detail kerusakan, foto, dan lokasi</p>
              </div>
              
              <div className="text-center" data-testid="citizen-step-3">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 carved-border">
                  <span className="text-2xl font-bold text-secondary-foreground">3</span>
                </div>
                <h4 className="text-lg font-semibold mb-3">Kirim Laporan</h4>
                <p className="text-muted-foreground">Submit laporan dan dapatkan nomor tiket untuk tracking</p>
              </div>
              
              <div className="text-center" data-testid="citizen-step-4">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 carved-border">
                  <span className="text-2xl font-bold text-primary-foreground">4</span>
                </div>
                <h4 className="text-lg font-semibold mb-3">Pantau Status</h4>
                <p className="text-muted-foreground">Dapatkan update status perbaikan secara real-time</p>
              </div>
            </div>
          </div>
          
          {/* For Admin */}
          <div>
            <h3 className="text-2xl font-bold text-primary font-serif mb-8 text-center" data-testid="admin-section-title">
              Untuk Admin Pemerintah
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center" data-testid="admin-step-1">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 carved-border">
                  <span className="text-2xl font-bold text-secondary-foreground">1</span>
                </div>
                <h4 className="text-lg font-semibold mb-3">Terima Laporan</h4>
                <p className="text-muted-foreground">Menerima notifikasi laporan baru dari masyarakat</p>
              </div>
              
              <div className="text-center" data-testid="admin-step-2">
                <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 carved-border">
                  <span className="text-2xl font-bold text-accent-foreground">2</span>
                </div>
                <h4 className="text-lg font-semibold mb-3">Verifikasi</h4>
                <p className="text-muted-foreground">Verifikasi laporan dan tentukan skala prioritas perbaikan</p>
              </div>
              
              <div className="text-center" data-testid="admin-step-3">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 carved-border">
                  <span className="text-2xl font-bold text-primary-foreground">3</span>
                </div>
                <h4 className="text-lg font-semibold mb-3">Proses Perbaikan</h4>
                <p className="text-muted-foreground">Koordinasi dengan tim lapangan untuk perbaikan</p>
              </div>
              
              <div className="text-center" data-testid="admin-step-4">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 carved-border">
                  <span className="text-2xl font-bold text-secondary-foreground">4</span>
                </div>
                <h4 className="text-lg font-semibold mb-3">Update Status</h4>
                <p className="text-muted-foreground">Update status laporan hingga selesai diperbaiki</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 ukir-pattern"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary font-serif mb-6" data-testid="cta-title">
            Bergabunglah dalam Membangun Indonesia yang Lebih Baik
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="cta-description">
            Setiap laporan Anda berkontribusi pada perbaikan infrastruktur jalan Indonesia. 
            Mari bersama-sama menciptakan perjalanan yang aman dan nyaman.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleLogin}
              className="px-8 py-4 bg-primary text-primary-foreground font-semibold hover:bg-secondary carved-border"
              data-testid="cta-register-citizen"
            >
              <Camera className="mr-2 h-5 w-5" />
              Daftar Sebagai Masyarakat
            </Button>
            <Button 
              variant="outline"
              onClick={handleLogin}
              className="px-8 py-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              data-testid="cta-login-admin"
            >
              <Shield className="mr-2 h-5 w-5" />
              Masuk Sebagai Admin
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div data-testid="footer-brand">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-primary-foreground rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-lg font-serif">S</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-serif">SiAdu</h3>
                  <p className="text-sm opacity-80">Sistem Pengaduan</p>
                </div>
              </div>
              <p className="opacity-80 leading-relaxed">
                Menghubungkan masyarakat dengan pemerintah untuk infrastruktur jalan yang lebih baik.
              </p>
            </div>
            
            <div data-testid="footer-features">
              <h4 className="font-semibold mb-4">Fitur</h4>
              <ul className="space-y-2 opacity-80">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Laporan Kerusakan</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Tracking Status</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Dashboard Admin</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Peta Interaktif</a></li>
              </ul>
            </div>
            
            <div data-testid="footer-help">
              <h4 className="font-semibold mb-4">Bantuan</h4>
              <ul className="space-y-2 opacity-80">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Cara Penggunaan</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">FAQ</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Kontak Support</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Syarat & Ketentuan</a></li>
              </ul>
            </div>
            
            <div data-testid="footer-contact">
              <h4 className="font-semibold mb-4">Kontak</h4>
              <div className="space-y-3 opacity-80">
                <div className="flex items-center space-x-3">
                  <span>📧</span>
                  <span>info@siadu.go.id</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span>📞</span>
                  <span>021-1234-5678</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span>📍</span>
                  <span>Jakarta, Indonesia</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center opacity-80" data-testid="footer-copyright">
            <p>&copy; 2024 SiAdu - Sistem Pengaduan Masyarakat. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modals */}
      <AuthModals
        loginOpen={loginOpen}
        registerOpen={registerOpen}
        onLoginOpenChange={setLoginOpen}
        onRegisterOpenChange={setRegisterOpen}
        onSwitchToRegister={handleSwitchToRegister}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </div>
  );
}
