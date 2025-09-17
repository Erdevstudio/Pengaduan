import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  Settings,
  MapPin,
  Calendar,
  User,
  AlertCircle,
  CheckCircle2,
  Clock,
  LogOut,
  Shield,
  Users,
  FileText,
  TrendingUp
} from "lucide-react";
import { type ReportWithUser } from "@shared/schema";

export default function AdminDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [selectedReportId, setSelectedReportId] = useState<number | null>(null);
  const [updateData, setUpdateData] = useState({
    status: '',
    priority: '',
    adminNotes: ''
  });

  // Redirect if not admin
  useEffect(() => {
    if (user && user.role !== 'admin') {
      toast({
        title: "Access Denied",
        description: "You need admin privileges to access this page.",
        variant: "destructive",
      });
      window.location.href = "/";
    }
  }, [user, toast]);

  // Fetch all reports for admin
  const { data: reports, isLoading, isError, error } = useQuery<ReportWithUser[]>({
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

  // Update report mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number, data: any }) => {
      await apiRequest("PATCH", `/api/reports/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/reports'] });
      setSelectedReportId(null);
      setUpdateData({ status: '', priority: '', adminNotes: '' });
      toast({
        title: "Berhasil",
        description: "Status laporan berhasil diperbarui",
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
        description: "Failed to update report",
        variant: "destructive",
      });
    },
  });

  const handleUpdateReport = (reportId: number) => {
    if (!updateData.status && !updateData.priority && !updateData.adminNotes) {
      toast({
        title: "Error",
        description: "Please fill at least one field to update",
        variant: "destructive",
      });
      return;
    }

    const dataToUpdate: any = {};
    if (updateData.status) dataToUpdate.status = updateData.status;
    if (updateData.priority) dataToUpdate.priority = updateData.priority;
    if (updateData.adminNotes) dataToUpdate.adminNotes = updateData.adminNotes;

    updateMutation.mutate({ id: reportId, data: dataToUpdate });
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

  // Calculate statistics
  const stats = reports ? {
    total: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    inProgress: reports.filter(r => r.status === 'in_progress' || r.status === 'verified').length,
    completed: reports.filter(r => r.status === 'completed').length,
  } : { total: 0, pending: 0, inProgress: 0, completed: 0 };

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Shield className="h-16 w-16 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-primary mb-2">Access Denied</h2>
          <p className="text-muted-foreground">You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 carved-border">
            <Shield className="h-8 w-8 text-secondary-foreground" />
          </div>
          <p className="text-muted-foreground">Memuat dashboard admin...</p>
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
            <div className="flex items-center space-x-3" data-testid="admin-header-logo">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center carved-border">
                <Shield className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary font-serif">SiAdu Admin</h1>
                <p className="text-sm text-muted-foreground">Dashboard Pemerintah</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2" data-testid="admin-user-info">
                <User className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-medium">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}`
                    : user?.email
                  } (Admin)
                </span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                data-testid="button-admin-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-primary font-serif mb-2" data-testid="admin-dashboard-title">
            Dashboard Admin
          </h2>
          <p className="text-muted-foreground">
            Kelola laporan kerusakan jalan dari masyarakat
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="carved-border" data-testid="stat-total-reports">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Laporan</p>
                  <p className="text-2xl font-bold text-primary">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="carved-border" data-testid="stat-pending-reports">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Menunggu</p>
                  <p className="text-2xl font-bold text-primary">{stats.pending}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="carved-border" data-testid="stat-progress-reports">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <Settings className="h-6 w-6 text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Diproses</p>
                  <p className="text-2xl font-bold text-primary">{stats.inProgress}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="carved-border" data-testid="stat-completed-reports">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Selesai</p>
                  <p className="text-2xl font-bold text-primary">{stats.completed}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reports List */}
        <Card className="carved-border" data-testid="reports-list">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Daftar Laporan</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {reports && reports.length > 0 ? (
              <div className="space-y-0">
                {reports.map((report, index) => (
                  <div key={report.id} className={`p-6 ${index !== reports.length - 1 ? 'border-b border-border' : ''}`} data-testid={`admin-report-${report.id}`}>
                    <div className="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0 xl:space-x-6">
                      {/* Report Image */}
                      {report.imageUrl && (
                        <div className="xl:w-48 xl:flex-shrink-0">
                          <img 
                            src={report.imageUrl} 
                            alt="Foto kerusakan"
                            className="w-full h-32 xl:h-24 object-cover rounded-lg border border-border"
                            data-testid={`admin-report-image-${report.id}`}
                          />
                        </div>
                      )}
                      
                      {/* Report Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-2 lg:space-y-0 mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-primary mb-1" data-testid={`admin-report-title-${report.id}`}>
                              {report.title}
                            </h3>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                              <Users className="h-4 w-4" />
                              <span data-testid={`admin-report-user-${report.id}`}>
                                {report.user.firstName && report.user.lastName 
                                  ? `${report.user.firstName} ${report.user.lastName}`
                                  : report.user.email
                                }
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Badge 
                              variant={getStatusColor(report.status)} 
                              className="flex items-center space-x-1"
                              data-testid={`admin-report-status-${report.id}`}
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
                                data-testid={`admin-report-priority-${report.id}`}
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
                        
                        <p className="text-muted-foreground mb-3 line-clamp-2" data-testid={`admin-report-description-${report.id}`}>
                          {report.description}
                        </p>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span data-testid={`admin-report-address-${report.id}`}>{report.address}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span data-testid={`admin-report-date-${report.id}`}>
                              {new Date(report.createdAt!).toLocaleDateString('id-ID')}
                            </span>
                          </div>
                        </div>
                        
                        {report.adminNotes && (
                          <div className="mb-4 p-3 bg-muted rounded-lg">
                            <p className="text-sm font-medium text-primary mb-1">Catatan Admin:</p>
                            <p className="text-sm text-muted-foreground" data-testid={`admin-report-notes-${report.id}`}>
                              {report.adminNotes}
                            </p>
                          </div>
                        )}
                        
                        {/* Update Form */}
                        {selectedReportId === report.id ? (
                          <div className="space-y-4 p-4 border border-border rounded-lg bg-card" data-testid={`admin-update-form-${report.id}`}>
                            <div className="grid sm:grid-cols-2 gap-4">
                              <div>
                                <Label>Status</Label>
                                <Select 
                                  value={updateData.status} 
                                  onValueChange={(value) => setUpdateData(prev => ({ ...prev, status: value }))}
                                >
                                  <SelectTrigger data-testid={`admin-select-status-${report.id}`}>
                                    <SelectValue placeholder="Pilih status" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="pending">Menunggu</SelectItem>
                                    <SelectItem value="verified">Terverifikasi</SelectItem>
                                    <SelectItem value="in_progress">Diproses</SelectItem>
                                    <SelectItem value="completed">Selesai</SelectItem>
                                    <SelectItem value="rejected">Ditolak</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              
                              <div>
                                <Label>Prioritas</Label>
                                <Select 
                                  value={updateData.priority} 
                                  onValueChange={(value) => setUpdateData(prev => ({ ...prev, priority: value }))}
                                >
                                  <SelectTrigger data-testid={`admin-select-priority-${report.id}`}>
                                    <SelectValue placeholder="Pilih prioritas" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="low">Rendah</SelectItem>
                                    <SelectItem value="medium">Sedang</SelectItem>
                                    <SelectItem value="high">Tinggi</SelectItem>
                                    <SelectItem value="urgent">Mendesak</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            
                            <div>
                              <Label>Catatan Admin</Label>
                              <Textarea
                                value={updateData.adminNotes}
                                onChange={(e) => setUpdateData(prev => ({ ...prev, adminNotes: e.target.value }))}
                                placeholder="Tambahkan catatan untuk laporan ini..."
                                rows={3}
                                data-testid={`admin-textarea-notes-${report.id}`}
                              />
                            </div>
                            
                            <div className="flex space-x-2">
                              <Button 
                                onClick={() => handleUpdateReport(report.id)}
                                disabled={updateMutation.isPending}
                                size="sm"
                                data-testid={`admin-button-save-${report.id}`}
                              >
                                {updateMutation.isPending ? "Menyimpan..." : "Simpan"}
                              </Button>
                              <Button 
                                variant="outline" 
                                onClick={() => {
                                  setSelectedReportId(null);
                                  setUpdateData({ status: '', priority: '', adminNotes: '' });
                                }}
                                size="sm"
                                data-testid={`admin-button-cancel-${report.id}`}
                              >
                                Batal
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => {
                              setSelectedReportId(report.id);
                              setUpdateData({
                                status: report.status,
                                priority: report.priority || '',
                                adminNotes: report.adminNotes || ''
                              });
                            }}
                            data-testid={`admin-button-update-${report.id}`}
                          >
                            <Settings className="h-4 w-4 mr-2" />
                            Update Status
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center" data-testid="admin-empty-reports">
                <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-primary mb-2">Belum Ada Laporan</h3>
                <p className="text-muted-foreground">
                  Belum ada laporan kerusakan jalan dari masyarakat.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
