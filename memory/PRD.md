# TriSense Heal Patch — Product Requirements Document

## Original Problem Statement
Create a modern, responsive, medical-technology themed website for a student innovation project called TriSense Heal Patch — a smart wound monitoring patch that detects infection using color-changing biosensors. The website should have a clean, futuristic UI with blue-green medical tones, minimal text, and strong visuals.

## User Persona
- **Exhibition visitors / judges** — exploring the project at a student showcase
- **Patients / caregivers (educational)** — learning wound-care basics
- **Team members / faculty** — reviewing project info and demos

## Core Requirements (Static)
1. Home page with tagline "Smart Healing, Real-Time Care" + CTAs (Scan / Learn / First Aid)
2. Scan Patch page — camera/upload + color analysis (real + simulation)
3. Learn the Patch — anthocyanin (pH), curcumin (bacterial), hydrogel (moisture)
4. First Aid Guide — cleaning, dressing, infection signs, precautions
5. Injection & Safety — hygiene, safe injection, contamination prevention
6. Video section — embedded demo videos
7. QR scanner + static QR linking to Scan Patch
8. Team section with project description
9. Mobile-friendly, exhibition-suitable

## Architecture
- **Frontend**: React 19 + react-router-dom + Tailwind + shadcn/ui + lucide-react
  - QR: html5-qrcode (scan), qrcode.react (display)
  - PDF: jspdf
  - Color analysis: in-browser canvas pixel sampling (HSL classification)
- **Backend**: FastAPI + Mongo (template, /api/status only — no auth required)
- **Fonts**: Outfit (headings) + DM Sans (body)
- **Theme**: Light, blue-green medical (teal #0D9488, cyan #06B6D4)

## What's Implemented (2026-02)
- [x] Multi-page layout: Home, Scan, Learn, First Aid, Injection Safety, Videos, QR, Team
- [x] Sticky responsive navbar with mobile menu, footer
- [x] Hero with animated entry + live-status glass card
- [x] Three sensor zone cards (anthocyanin / curcumin / hydrogel)
- [x] Quick-access grid
- [x] Scan Patch: camera, upload, real pixel-color analysis, simulation, status card, save to localStorage, PDF download
- [x] Learn page: 3 sensor panels + 4-step process + color legend
- [x] First Aid: 5 cleaning steps + infection signs + precautions + when-to-see-doctor
- [x] Injection & Safety: hygiene, safe injection, contamination, sharps disposal
- [x] Videos: 4 placeholder video cards (ready for team's uploaded videos)
- [x] QR page: working scanner + static QR + copy link
- [x] Team page: project description + 6 members + team stats card

## Backlog (Prioritized)
- **P1**: Embed actual project demo videos when team uploads them
- **P1**: Add data-uri thumbnail / camera capture filter improvements for scan accuracy
- **P2**: Optional cloud save with email/name (no full account)
- **P2**: Multi-language support (English / Hindi)
- **P2**: Patch QR code generator for unique tagging
- **P3**: Heatmap overlay on scanned image showing detected zones
