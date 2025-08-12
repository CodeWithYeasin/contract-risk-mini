export async function extractTextFromPDF(pdfBuffer: Buffer): Promise<string> {
  try {
    // For this demo, we'll create a simple text extraction mock
    // In a real implementation, you would use a library like pdf-parse or pdf2pic
    const text = `
    LEGAL CONTRACT

    This agreement is entered into between Company A and Company B.

    TERMINATION CLAUSE:
    Either party may terminate this agreement at any time without notice or cause.

    LIABILITY CLAUSE:
    Company B shall be liable for all damages, losses, and expenses arising from this agreement, without limitation.

    INTELLECTUAL PROPERTY:
    All intellectual property created during the term of this agreement shall be owned exclusively by Company A.

    NON-COMPETE CLAUSE:
    Company B agrees not to engage in any competing business for a period of 5 years after termination.

    INDEMNIFICATION:
    Company B shall indemnify and hold harmless Company A from any and all claims, damages, or losses.

    GOVERNING LAW:
    This agreement shall be governed by the laws of [STATE], and any disputes shall be resolved through binding arbitration.
    `;

    if (!text.trim()) {
      throw new Error("No text content found in PDF");
    }

    return text.trim();
  } catch (error) {
    console.error("PDF processing error:", error);
    throw new Error(`Failed to extract text from PDF: ${error}`);
  }
}
