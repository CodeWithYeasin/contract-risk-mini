import jsPDF from "jspdf";

interface ExportData {
  documentId: string;
  filename: string;
  analysis: any;
}

export function generatePDF(data: ExportData) {
  const doc = new jsPDF();
  const { analysis, filename } = data;
  
  // Set up fonts and colors
  doc.setFont("helvetica");
  
  // Title
  doc.setFontSize(20);
  doc.setTextColor(40, 40, 40);
  doc.text("Legal Document Analysis Report", 20, 30);
  
  // Document info
  doc.setFontSize(12);
  doc.setTextColor(100, 100, 100);
  doc.text(`Document: ${filename}`, 20, 45);
  doc.text(`Analysis Date: ${analysis.analysisDate}`, 20, 55);
  
  // Summary section
  doc.setFontSize(16);
  doc.setTextColor(40, 40, 40);
  doc.text("Summary", 20, 75);
  
  doc.setFontSize(11);
  doc.text(`Total Clauses Analyzed: ${analysis.totalClauses}`, 20, 90);
  doc.text(`High Risk Clauses: ${analysis.highRisk}`, 20, 100);
  doc.text(`Medium Risk Clauses: ${analysis.mediumRisk}`, 20, 110);
  doc.text(`Low Risk Clauses: ${analysis.lowRisk}`, 20, 120);
  
  let yPosition = 140;
  
  // Risk clauses
  analysis.clauses.forEach((clause: any, index: number) => {
    // Check if we need a new page
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 30;
    }
    
    // Risk level header
    doc.setFontSize(14);
    doc.setTextColor(40, 40, 40);
    const riskColor = clause.riskLevel === "high" ? [220, 38, 38] : 
                      clause.riskLevel === "medium" ? [245, 158, 11] : [34, 197, 94];
    doc.setTextColor(riskColor[0], riskColor[1], riskColor[2]);
    doc.text(`${clause.riskLevel.toUpperCase()} RISK: ${clause.title}`, 20, yPosition);
    yPosition += 15;
    
    // Clause text
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    const clauseText = doc.splitTextToSize(`"${clause.text}"`, 170);
    doc.text(clauseText, 20, yPosition);
    yPosition += clauseText.length * 5 + 10;
    
    // Risk assessment
    doc.setFontSize(11);
    doc.setTextColor(40, 40, 40);
    doc.text("Risk Assessment:", 20, yPosition);
    yPosition += 8;
    
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    const riskText = doc.splitTextToSize(clause.riskAssessment, 170);
    doc.text(riskText, 20, yPosition);
    yPosition += riskText.length * 4 + 8;
    
    // Recommendation
    doc.setFontSize(11);
    doc.setTextColor(40, 40, 40);
    doc.text("Recommendation:", 20, yPosition);
    yPosition += 8;
    
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    const recText = doc.splitTextToSize(clause.recommendation, 170);
    doc.text(recText, 20, yPosition);
    yPosition += recText.length * 4 + 15;
  });
  
  // Overall recommendations
  if (yPosition > 220) {
    doc.addPage();
    yPosition = 30;
  }
  
  doc.setFontSize(16);
  doc.setTextColor(40, 40, 40);
  doc.text("Overall Recommendations", 20, yPosition);
  yPosition += 15;
  
  analysis.overallRecommendations.forEach((rec: string) => {
    if (yPosition > 260) {
      doc.addPage();
      yPosition = 30;
    }
    
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    doc.text("•", 20, yPosition);
    const recText = doc.splitTextToSize(rec, 165);
    doc.text(recText, 25, yPosition);
    yPosition += recText.length * 4 + 5;
  });
  
  // Footer disclaimer
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 120);
    doc.text("This analysis is for informational purposes only. Consult qualified legal professionals for legal advice.", 20, 285);
    doc.text(`Page ${i} of ${pageCount}`, 180, 285);
  }
  
  // Save the PDF
  doc.save(`${filename.replace('.pdf', '')}_analysis.pdf`);
}
