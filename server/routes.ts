import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { extractTextFromPDF } from "./services/pdfProcessor";
import { analyzeLegalDocument } from "./services/gemini";
import { insertDocumentSchema } from "@shared/schema";

interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // PDF upload and analysis endpoint
  app.post("/api/analyze", upload.single("pdf"), async (req: MulterRequest, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({ 
          message: "No PDF file uploaded" 
        });
      }

      console.log(`Processing PDF: ${req.file.originalname}, Size: ${req.file.size} bytes`);

      // Extract text from PDF
      const extractedText = await extractTextFromPDF(req.file.buffer);
      
      if (!extractedText || extractedText.length < 100) {
        return res.status(400).json({ 
          message: "PDF appears to be empty or contains insufficient text for analysis" 
        });
      }

      console.log(`Extracted ${extractedText.length} characters from PDF`);

      // Create document record
      const document = await storage.createDocument({
        filename: req.file.originalname,
        content: extractedText,
      });

      // Analyze with Gemini AI
      console.log("Starting AI analysis...");
      const analysis = await analyzeLegalDocument(extractedText);
      
      // Update document with analysis
      await storage.updateDocumentAnalysis(document.id, analysis);

      console.log(`Analysis complete. Found ${analysis.clauses.length} risky clauses`);

      res.json({
        documentId: document.id,
        filename: req.file.originalname,
        analysis: analysis
      });

    } catch (error) {
      console.error("Analysis error:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Analysis failed" 
      });
    }
  });

  // Get analysis results
  app.get("/api/document/:id", async (req, res) => {
    try {
      const document = await storage.getDocument(req.params.id);
      
      if (!document) {
        return res.status(404).json({ 
          message: "Document not found" 
        });
      }

      res.json({
        id: document.id,
        filename: document.filename,
        analysis: document.analysis,
        createdAt: document.createdAt
      });

    } catch (error) {
      console.error("Document retrieval error:", error);
      res.status(500).json({ 
        message: "Failed to retrieve document" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
