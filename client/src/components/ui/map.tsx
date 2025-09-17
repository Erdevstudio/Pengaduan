import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Locate } from "lucide-react";

interface MapComponentProps {
  onLocationSelect: (location: { lat: number, lng: number }) => void;
  selectedLocation: { lat: number, lng: number } | null;
}

export function MapComponent({ onLocationSelect, selectedLocation }: MapComponentProps) {
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser");
      return;
    }

    setIsLocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        onLocationSelect(location);
        setIsLocating(false);
      },
      (error) => {
        setError("Unable to get your location. Please try again.");
        setIsLocating(false);
        console.error("Geolocation error:", error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  // Jakarta default location
  const defaultLocation = { lat: -6.2088, lng: 106.8456 };
  const displayLocation = selectedLocation || defaultLocation;

  return (
    <div className="space-y-4">
      <Card className="p-4 h-64 bg-muted relative overflow-hidden" data-testid="map-container">
        {/* Map placeholder with Indonesian street view */}
        <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted-foreground/10 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
            <p className="text-sm font-medium text-primary">Interactive Map</p>
            <p className="text-xs text-muted-foreground">
              {selectedLocation 
                ? `Koordinat: ${selectedLocation.lat.toFixed(6)}, ${selectedLocation.lng.toFixed(6)}`
                : "Klik tombol di bawah untuk menentukan lokasi"
              }
            </p>
          </div>
        </div>
        
        {/* Location marker if selected */}
        {selectedLocation && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <MapPin className="h-8 w-8 text-destructive drop-shadow-lg" data-testid="location-marker" />
          </div>
        )}
      </Card>
      
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={getCurrentLocation}
          disabled={isLocating}
          className="flex-1"
          data-testid="button-get-location"
        >
          <Locate className={`h-4 w-4 mr-2 ${isLocating ? 'animate-spin' : ''}`} />
          {isLocating ? "Mendapatkan lokasi..." : "Gunakan Lokasi Saat Ini"}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          onClick={() => onLocationSelect(defaultLocation)}
          className="flex-1"
          data-testid="button-use-default"
        >
          <MapPin className="h-4 w-4 mr-2" />
          Gunakan Lokasi Jakarta
        </Button>
      </div>
      
      {error && (
        <div className="text-sm text-destructive bg-destructive/10 p-2 rounded" data-testid="location-error">
          {error}
        </div>
      )}
      
      <div className="text-xs text-muted-foreground">
        <p>
          <strong>Catatan:</strong> Dalam implementasi lengkap, komponen ini akan menggunakan 
          Google Maps atau Leaflet untuk peta interaktif yang sebenarnya dengan kemampuan 
          klik dan drag untuk memilih lokasi secara presisi.
        </p>
      </div>
    </div>
  );
}
