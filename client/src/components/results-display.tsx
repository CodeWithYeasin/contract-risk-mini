import { Download, AlertTriangle, CheckCircle, AlertCircle, Lightbulb } from "lucide-react";
import { generatePDF } from "@/lib/pdfExport";

interface ResultsDisplayProps {
  result: {
    documentId: string;
    filename: string;
    analysis: any;
  };
  onAnalyzeNew: () => void;
}

export default function ResultsDisplay({ result, onAnalyzeNew }: ResultsDisplayProps) {
  const { analysis } = result;

  const handleDownloadPDF = () => {
    generatePDF(result);
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case "high":
        return <AlertTriangle className="text-white w-3 h-3" />;
      case "medium":
        return <AlertCircle className="text-white w-3 h-3" />;
      case "low":
        return <CheckCircle className="text-white w-3 h-3" />;
      default:
        return <AlertCircle className="text-white w-3 h-3" />;
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "high":
        return {
          border: "border-red-500",
          bg: "bg-red-500",
          textBg: "bg-red-100",
          textColor: "text-red-700",
          badge: "bg-red-100 text-red-700"
        };
      case "medium":
        return {
          border: "border-amber-500",
          bg: "bg-amber-500",
          textBg: "bg-amber-100",
          textColor: "text-amber-700",
          badge: "bg-amber-100 text-amber-700"
        };
      case "low":
        return {
          border: "border-green-500",
          bg: "bg-green-500",
          textBg: "bg-green-100",
          textColor: "text-green-700",
          badge: "bg-green-100 text-green-700"
        };
      default:
        return {
          border: "border-gray-500",
          bg: "bg-gray-500",
          textBg: "bg-gray-100",
          textColor: "text-gray-700",
          badge: "bg-gray-100 text-gray-700"
        };
    }
  };

  const getRiskLabel = (riskLevel: string) => {
    switch (riskLevel) {
      case "high":
        return "Critical";
      case "medium":
        return "Caution";
      case "low":
        return "Acceptable";
      default:
        return "Unknown";
    }
  };

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Analysis Results</h2>
            <p className="text-gray-600">Document analyzed on {analysis.analysisDate}</p>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleDownloadPDF}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button 
              onClick={onAnalyzeNew}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <span>Analyze New Document</span>
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-gray-900">{analysis.totalClauses}</div>
            <div className="text-sm text-gray-600">Total Clauses</div>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-red-500">{analysis.highRisk}</div>
            <div className="text-sm text-red-600">High Risk</div>
          </div>
          <div className="bg-amber-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-amber-500">{analysis.mediumRisk}</div>
            <div className="text-sm text-amber-600">Medium Risk</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-500">{analysis.lowRisk}</div>
            <div className="text-sm text-green-600">Low Risk</div>
          </div>
        </div>
      </div>

      {/* Risk Clauses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {analysis.clauses.map((clause: any, index: number) => {
          const colors = getRiskColor(clause.riskLevel);
          return (
            <div key={index} className={`bg-white rounded-xl shadow-sm border-l-4 ${colors.border} border-r border-t border-b border-gray-200 p-6`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-6 h-6 ${colors.bg} rounded-full flex items-center justify-center`}>
                    {getRiskIcon(clause.riskLevel)}
                  </div>
                  <h3 className="font-semibold text-gray-900">{clause.riskLevel.charAt(0).toUpperCase() + clause.riskLevel.slice(1)} Risk Clause</h3>
                </div>
                <span className={`${colors.badge} px-2 py-1 rounded-full text-xs font-medium`}>
                  {getRiskLabel(clause.riskLevel)}
                </span>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">{clause.title}</h4>
                  <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700 font-mono">
                    "{clause.text}"
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Risk Assessment</h4>
                  <p className="text-sm text-gray-600">
                    {clause.riskAssessment}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Recommendation</h4>
                  <p className="text-sm text-gray-600">
                    {clause.recommendation}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {/* Overall Recommendations */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <Lightbulb className="text-white w-3 h-3" />
            </div>
            <h3 className="font-semibold text-gray-900">Overall Recommendations</h3>
          </div>
          
          <div className="space-y-3">
            {analysis.overallRecommendations.map((recommendation: string, index: number) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-gray-600">{recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
