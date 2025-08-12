import { useState } from "react";
import FileUpload from "@/components/file-upload";
import LoadingState from "@/components/loading-state";
import ResultsDisplay from "@/components/results-display";
import { Shield, HelpCircle, Settings } from "lucide-react";

type AppState = "upload" | "loading" | "results" | "error";

interface AnalysisResult {
  documentId: string;
  filename: string;
  analysis: any;
}

export default function Home() {
  const [appState, setAppState] = useState<AppState>("upload");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string>("");

  const handleAnalysisStart = () => {
    setAppState("loading");
    setError("");
  };

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setAppState("results");
  };

  const handleAnalysisError = (errorMessage: string) => {
    setError(errorMessage);
    setAppState("error");
  };

  const handleReset = () => {
    setAppState("upload");
    setAnalysisResult(null);
    setError("");
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Navigation Header */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Shield className="text-white w-4 h-4" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Legal Clause Analyzer</h1>
                <p className="text-xs text-gray-600">AI-Powered Risk Detection</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900 transition-colors">
                <HelpCircle className="w-5 h-5" />
              </button>
              <button className="text-gray-600 hover:text-gray-900 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {appState === "upload" && (
          <FileUpload 
            onAnalysisStart={handleAnalysisStart}
            onAnalysisComplete={handleAnalysisComplete}
            onAnalysisError={handleAnalysisError}
          />
        )}

        {appState === "loading" && <LoadingState />}

        {appState === "results" && analysisResult && (
          <ResultsDisplay 
            result={analysisResult}
            onAnalyzeNew={handleReset}
          />
        )}

        {appState === "error" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-red-500 w-8 h-8" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Analysis Failed</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button 
              onClick={handleReset}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-green-600 rounded flex items-center justify-center">
                <Shield className="text-white w-3 h-3" />
              </div>
              <span className="text-gray-600 text-sm">Legal Clause Analyzer</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Support</a>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-600">
              <Shield className="inline w-3 h-3 mr-1" />
              This tool provides AI-powered analysis for informational purposes only. Always consult with qualified legal professionals for legal advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
