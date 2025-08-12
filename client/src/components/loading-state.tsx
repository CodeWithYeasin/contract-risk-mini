import { CheckCircle, Loader2, Circle } from "lucide-react";

export default function LoadingState() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <Loader2 className="w-12 h-12 text-green-600 animate-spin" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Analyzing Document</h3>
        <p className="text-gray-600">AI is examining your document for potential risk clauses...</p>
        
        {/* Progress Steps */}
        <div className="mt-6 max-w-md mx-auto">
          <div className="space-y-3">
            <div className="flex items-center text-sm">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mr-3">
                <CheckCircle className="text-white w-3 h-3" />
              </div>
              <span className="text-gray-900">Extracting text from PDF</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center mr-3">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
              <span className="text-gray-900">Analyzing with AI</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="w-5 h-5 rounded-full bg-gray-300 mr-3 flex items-center justify-center">
                <Circle className="w-3 h-3 text-gray-500" />
              </div>
              <span className="text-gray-500">Formatting results</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
