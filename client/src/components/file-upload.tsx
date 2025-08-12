import { useState, useRef } from "react";
import { FileText, Upload, X } from "lucide-react";

interface FileUploadProps {
  onAnalysisStart: () => void;
  onAnalysisComplete: (result: any) => void;
  onAnalysisError: (error: string) => void;
}

export default function FileUpload({ onAnalysisStart, onAnalysisComplete, onAnalysisError }: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file.type !== "application/pdf") {
      onAnalysisError("Please select a PDF file");
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
      onAnalysisError("File size must be less than 10MB");
      return;
    }

    setSelectedFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    onAnalysisStart();

    const formData = new FormData();
    formData.append("pdf", selectedFile);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Analysis failed");
      }

      const result = await response.json();
      onAnalysisComplete(result);
    } catch (error) {
      onAnalysisError(error instanceof Error ? error.message : "Analysis failed");
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Upload Legal Document</h2>
        <p className="text-gray-600">Upload a PDF contract or legal document for AI-powered risk analysis</p>
      </div>

      {/* File Upload Area */}
      <div className="relative">
        <div 
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer ${
            isDragOver 
              ? "border-green-600 bg-green-50" 
              : "border-gray-300 hover:border-green-600 hover:bg-green-50"
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center space-y-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
              isDragOver ? "bg-green-100" : "bg-gray-100"
            }`}>
              <FileText className={`w-8 h-8 transition-colors ${
                isDragOver ? "text-green-600" : "text-gray-400"
              }`} />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">Drop your PDF here</h3>
              <p className="text-gray-600">or <span className="text-green-600 font-medium">browse files</span></p>
            </div>
            <p className="text-sm text-gray-500">Supports PDF files up to 10MB</p>
          </div>
          <input 
            ref={fileInputRef}
            type="file" 
            accept=".pdf" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleFileInputChange}
          />
        </div>

        {/* Selected File Display */}
        {selectedFile && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="text-red-500 w-5 h-5" />
                <div>
                  <p className="font-medium text-gray-900">{selectedFile.name}</p>
                  <p className="text-sm text-gray-600">{formatFileSize(selectedFile.size)}</p>
                </div>
              </div>
              <button 
                onClick={handleRemoveFile}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center mt-8">
        <button 
          onClick={handleAnalyze}
          disabled={!selectedFile}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          <Upload className="w-4 h-4" />
          <span>Analyze Document</span>
        </button>
      </div>
    </div>
  );
}
