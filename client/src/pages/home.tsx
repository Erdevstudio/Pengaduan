import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { FileUpload } from "@/components/ui/file-upload";
import { MapComponent } from "@/components/ui/map";
import { 
  Plus, 
  MapPin, 
  Calendar, 
  User, 
  AlertCircle, 
  CheckCircle2, 
  Clock,
  LogOut,
  Camera
} from "lucide-react";
import { type Report } from "@shared/schema";

export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<{lat: number, lng: number} | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    damageType: "",
    address: ""
  });

  // Fetch user's reports
  const { data: reports, isLoading, isError, error } = useQuery<Report[]>({
    queryKey: ['/api/reports'],
    retry: false,
  });

  // Handle query errors
  useEffect(() => {
    if (isError && error) {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to load reports",
        variant: "destructive",
      });
    }
  }, [isError, error, toast]);

  // Create report mutation
  const createMutation = useMutation({
    mutationFn: async (data: FormData) => {
      await apiRequest("POST", "/api/reports", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/reports'] });
      setShowCreateForm(false);
      setFormData({ title: "", description: "", damageType: "", address: "" });
      setSelectedLocation(null);
      setSelectedFile(null);
      toast({
        title: "Berhasil",
        description: "Laporan berhasil dibuat",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to create report",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedLocation) {
      toast({
        title: "Error",
        description: "Please select a location on the map",
        variant: "destructive",
      });
      return;
    }

    const formDataObj = new FormData();
    formDataObj.append('title', formData.title);
    formDataObj.append('description', formData.description);
    formDataObj.append('damageType', formData.damageType);
    formDataObj.append('address', formData.address);
    formDataObj.append('latitude', selectedLocation.lat.toString());
    formDataObj.append('longitude', selectedLocation.lng.toString());
    
    if (selectedFile) {
      formDataObj.append('image', selectedFile);
    }

    createMutation.mutate(formDataObj);
  };

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'verified':
      case 'in_progress':
        return <AlertCircle className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle2 className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'secondary';
      case 'verified':
        return 'default';
      case 'in_progress':
        return 'default';
      case 'completed':
        return 'default';
      case 'rejected':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'destructive';
      case 'high':
        return 'destructive';
      case 'medium':
        return 'default';
      case 'low':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  const damageTypeOptions = [
    { value: 'pothole', label: 'Jalan Berlubang' },
    { value: 'asphalt_damage', label: 'Kerusakan Aspal' },
    { value: 'shoulder_damage', label: 'Bahu Jalan Rusak' },
    { value: 'missing_road_marks', label: 'Marka Jalan Hilang' },
    { value: 'other', label: 'Lainnya' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 carved-border">
            <span className="text-2xl font-bold text-primary-foreground font-serif">S</span>
          </div>
          <p className="text-muted-foreground">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card wood-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3" data-testid="header-logo">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center carved-border">
                <span className="text-primary-foreground font-bold text-xl font-serif">S</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary font-serif">SiAdu</h1>
                <p className="text-sm text-muted-foreground">Dashboard Masyarakat</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2" data-testid="user-info">
                <User className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-medium">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}`
                    : user?.email
                  }
                </span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-3xl font-bold text-primary font-serif" data-testid="dashboard-title">
              Laporan Saya
            </h2>
            <p className="text-muted-foreground">
              Kelola dan pantau status laporan kerusakan jalan Anda
            </p>
          </div>
          
          <Button 
            onClick={() => setShowCreateForm(true)}
            className="carved-border"
            data-testid="button-create-report"
          >
            <Plus className="h-4 w-4 mr-2" />
            Buat Laporan Baru
          </Button>
        </div>

        {/* Create Report Form */}
        {showCreateForm && (
          <Card className="mb-8 carved-border" data-testid="create-report-form">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Camera className="h-5 w-5" />
                <span>Buat Laporan Kerusakan Jalan</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Judul Laporan</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Misal: Jalan berlubang di depan SD 01"
                        required
                        data-testid="input-title"
                      />
                    </div>

                    <div>
                      <Label htmlFor="damageType">Jenis Kerusakan</Label>
                      <Select 
                        value={formData.damageType} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, damageType: value }))}
                        required
                      >
                        <SelectTrigger data-testid="select-damage-type">
                          <SelectValue placeholder="Pilih jenis kerusakan" />
                        </SelectTrigger>
                        <SelectContent>
                          {damageTypeOptions.map(option => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="description">Deskripsi Kerusakan</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Jelaskan kondisi kerusakan secara detail..."
                        rows={4}
                        required
                        data-testid="textarea-description"
                      />
                    </div>

                    <div>
                      <Label htmlFor="address">Alamat</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                        placeholder="Alamat lengkap lokasi kerusakan"
                        required
                        data-testid="input-address"
                      />
                    </div>

                    <div>
                      <Label>Upload Foto</Label>
                      <FileUpload 
                        onFileSelect={setSelectedFile}
                        selectedFile={selectedFile}
                        data-testid="file-upload"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Pilih Lokasi di Peta</Label>
                    <div className="mt-2">
                      <MapComponent
                        onLocationSelect={setSelectedLocation}
                        selectedLocation={selectedLocation}
                        data-testid="location-map"
                      />
                    </div>
                    {selectedLocation && (
                      <p className="text-sm text-muted-foreground mt-2" data-testid="selected-coordinates">
                        Koordinat: {selectedLocation.lat.toFixed(6)}, {selectedLocation.lng.toFixed(6)}
                      </p>
                    )}
                  </div>
                </div>

                <Separator />

                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                  <Button 
                    type="submit" 
                    disabled={createMutation.isPending}
                    className="carved-border"
                    data-testid="button-submit-report"
                  >
                    {createMutation.isPending ? "Mengirim..." : "Kirim Laporan"}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowCreateForm(false)}
                    data-testid="button-cancel-report"
                  >
                    Batal
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Reports List */}
        <div className="space-y-4">
          {reports && reports.length > 0 ? (
            reports.map((report) => (
              <Card key={report.id} className="carved-border" data-testid={`report-card-${report.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start space-y-4 lg:space-y-0 lg:space-x-6">
                    {/* Report Image */}
                    {report.imageUrl && (
                      <div className="lg:w-48 lg:flex-shrink-0">
                        <img 
                          src={report.imageUrl} 
                          alt="Foto kerusakan"
                          className="w-full h-32 lg:h-24 object-cover rounded-lg border border-border"
                          data-testid={`report-image-${report.id}`}
                        />
                      </div>
                    )}
                    
                    {/* Report Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between space-y-2 sm:space-y-0 mb-3">
                        <h3 className="text-lg font-semibold text-primary truncate" data-testid={`report-title-${report.id}`}>
                          {report.title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          <Badge 
                            variant={getStatusColor(report.status)} 
                            className="flex items-center space-x-1"
                            data-testid={`report-status-${report.id}`}
                          >
                            {getStatusIcon(report.status)}
                            <span className="capitalize">
                              {report.status === 'pending' && 'Menunggu'}
                              {report.status === 'verified' && 'Terverifikasi'}
                              {report.status === 'in_progress' && 'Diproses'}
                              {report.status === 'completed' && 'Selesai'}
                              {report.status === 'rejected' && 'Ditolak'}
                            </span>
                          </Badge>
                          {report.priority && (
                            <Badge 
                              variant={getPriorityColor(report.priority)}
                              data-testid={`report-priority-${report.id}`}
                            >
                              Prioritas {
                                report.priority === 'urgent' && 'Mendesak'
                                || report.priority === 'high' && 'Tinggi'
                                || report.priority === 'medium' && 'Sedang'
                                || report.priority === 'low' && 'Rendah'
                              }
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-3 line-clamp-2" data-testid={`report-description-${report.id}`}>
                        {report.description}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span data-testid={`report-address-${report.id}`}>{report.address}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span data-testid={`report-date-${report.id}`}>
                            {new Date(report.createdAt!).toLocaleDateString('id-ID')}
                          </span>
                        </div>
                      </div>
                      
                      {report.adminNotes && (
                        <div className="mt-3 p-3 bg-muted rounded-lg">
                          <p className="text-sm font-medium text-primary mb-1">Catatan Admin:</p>
                          <p className="text-sm text-muted-foreground" data-testid={`report-admin-notes-${report.id}`}>
                            {report.adminNotes}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="carved-border" data-testid="empty-reports">
              <CardContent className="p-8 text-center">
                <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-primary mb-2">Belum Ada Laporan</h3>
                <p className="text-muted-foreground mb-4">
                  Anda belum membuat laporan kerusakan jalan. Mulai berkontribusi untuk infrastruktur yang lebih baik.
                </p>
                <Button 
                  onClick={() => setShowCreateForm(true)}
                  className="carved-border"
                  data-testid="button-create-first-report"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Buat Laporan Pertama
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
