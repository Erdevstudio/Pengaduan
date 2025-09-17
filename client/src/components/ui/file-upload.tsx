import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, X, Image } from "lucide-react";

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
}

export function FileUpload({ onFileSelect, selectedFile }: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      onFileSelect(file);
    }
  };

  const handleRemoveFile = () => {
    onFileSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        data-testid="file-input"
      />
      
      {selectedFile ? (
        <Card className="p-4" data-testid="selected-file-preview">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image className="h-8 w-8 text-primary" />
              <div>
                <p className="font-medium text-sm" data-testid="selected-filename">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-muted-foreground" data-testid="selected-filesize">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRemoveFile}
              data-testid="button-remove-file"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Preview image if possible */}
          {selectedFile.type.startsWith('image/') && (
            <div className="mt-3">
              <img
                src={URL.createObjectURL(selectedFile)}
                alt="Preview"
                className="w-full h-32 object-cover rounded-lg border border-border"
                data-testid="image-preview"
              />
            </div>
          )}
        </Card>
      ) : (
        <Card 
          className="border-2 border-dashed border-border hover:border-primary transition-colors cursor-pointer"
          onClick={handleFileClick}
          data-testid="file-drop-zone"
        >
          <div className="p-8 text-center">
            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium mb-1">Klik untuk upload foto</p>
            <p className="text-sm text-muted-foreground">
              atau drag & drop file gambar di sini
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Max. 5MB (JPG, PNG, WebP)
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
