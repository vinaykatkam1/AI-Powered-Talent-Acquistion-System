package com.ai.aquisition.service;

import com.ai.aquisition.entity.Candidate;
import com.ai.aquisition.entity.Resume;
import com.ai.aquisition.repository.CandidateRepository;
import com.ai.aquisition.repository.ResumeRepository;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class ResumeService {
    @Autowired
    private ResumeRepository resumeRepository;
    @Autowired
    private CandidateRepository candidateRepository;

    public Resume uploadResume(Long candidateId, MultipartFile file) throws IOException {
        Candidate candidate = candidateRepository.findById(candidateId).orElseThrow(() -> new RuntimeException("Candidate not found"));
        Resume resume = resumeRepository.findByCandidate(candidate).orElse(new Resume());
        resume.setCandidate(candidate);
        resume.setFileName(file.getOriginalFilename());
        resume.setFileData(file.getBytes());
        resume.setExtractedText(extractText(file));
        return resumeRepository.save(resume);
    }

    private String extractText(MultipartFile file) throws IOException {
        String fileName = file.getOriginalFilename();
        if (fileName != null && fileName.toLowerCase().endsWith(".pdf")) {
            try (PDDocument document = PDDocument.load(file.getBytes())) {
                PDFTextStripper stripper = new PDFTextStripper();
                return stripper.getText(document);
            }
        } else if (fileName != null && fileName.toLowerCase().endsWith(".docx")) {
            try (XWPFDocument document = new XWPFDocument(file.getInputStream())) {
                StringBuilder text = new StringBuilder();
                List<XWPFParagraph> paragraphs = document.getParagraphs();
                for (XWPFParagraph paragraph : paragraphs) {
                    text.append(paragraph.getText()).append("\n");
                }
                return text.toString();
            }
        }
        throw new RuntimeException("Unsupported file format. Please upload PDF or DOCX.");
    }

    public Resume getResumeByCandidateId(Long candidateId) {
        Candidate candidate = candidateRepository.findById(candidateId).orElseThrow(() -> new RuntimeException("Candidate not found"));
        return resumeRepository.findByCandidate(candidate).orElse(null);
    }
}
