import { Upload, Music } from "lucide-react";
import { useState } from "react";

interface UploadZoneProps {
  onFileSelect?: (file: File) => void;
}

export default function UploadZone({ onFileSelect }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && (file.type === "audio/mpeg" || file.type === "audio/wav")) {
      setSelectedFile(file.name);
      onFileSelect?.(file);
      console.log('File dropped:', file.name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file.name);
      onFileSelect?.(file);
      console.log('File selected:', file.name);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-2xl p-8 transition-all ${
        isDragging
          ? "border-neon-blue bg-neon-blue/5 shadow-[0_0_20px_rgba(0,200,255,0.3)]"
          : "border-white/20"
      }`}
      data-testid="upload-zone"
    >
      <input
        type="file"
        accept="audio/mpeg,audio/wav"
        onChange={handleFileChange}
        className="hidden"
        id="audio-upload"
        data-testid="input-file"
      />
      
      <label
        htmlFor="audio-upload"
        className="flex flex-col items-center gap-4 cursor-pointer"
      >
        <div className={`p-6 rounded-full ${
          selectedFile 
            ? "bg-neon-green/20" 
            : "bg-neon-blue/20"
        }`}>
          {selectedFile ? (
            <Music className="w-12 h-12 text-neon-green" />
          ) : (
            <Upload className="w-12 h-12 text-neon-blue" />
          )}
        </div>
        
        <div className="text-center space-y-1">
          {selectedFile ? (
            <>
              <p className="text-foreground font-medium">{selectedFile}</p>
              <p className="text-sm text-neon-green">Ready to upload</p>
            </>
          ) : (
            <>
              <p className="text-foreground font-medium">
                Drop your track here or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                MP3 or WAV files supported
              </p>
            </>
          )}
        </div>
      </label>
    </div>
  );
}
