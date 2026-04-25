import { useRef, useState, useEffect } from "react";
import { Camera, Upload, RotateCcw, Download, Save, Sparkles, AlertTriangle, CheckCircle2, ShieldAlert, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { analyzeImage, simulateRandomResult } from "@/lib/colorAnalysis";
import jsPDF from "jspdf";

const STORAGE_KEY = "trisense_scan_history";

export default function ScanPatch() {
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { setHistory(JSON.parse(saved)); } catch { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    return () => stopCamera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
        setImageSrc(null);
        setResult(null);
      }
    } catch (e) {
      toast.error("Camera access denied. Please use upload instead.");
    }
  };

  const captureFromCamera = () => {
    if (!videoRef.current) return;
    const v = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    canvas.getContext("2d").drawImage(v, 0, 0);
    const dataUrl = canvas.toDataURL("image/png");
    setImageSrc(dataUrl);
    stopCamera();
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImageSrc(ev.target.result);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const runAnalysis = async () => {
    if (!imageSrc) {
      toast.error("Please upload or capture a patch image first.");
      return;
    }
    setAnalyzing(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1400));
    const img = new Image();
    img.onload = () => {
      const r = analyzeImage(img);
      setResult({ ...r, mode: "real", timestamp: new Date().toISOString() });
      setAnalyzing(false);
    };
    img.onerror = () => {
      setAnalyzing(false);
      toast.error("Could not read image. Try another file.");
    };
    img.src = imageSrc;
  };

  const runSimulation = async () => {
    setAnalyzing(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1400));
    const r = simulateRandomResult();
    setResult({ ...r, mode: "simulated", timestamp: new Date().toISOString() });
    setAnalyzing(false);
  };

  const reset = () => {
    setImageSrc(null);
    setResult(null);
    stopCamera();
  };

  const saveResult = () => {
    if (!result) return;
    const entry = {
      id: Date.now(),
      label: result.label,
      status: result.status,
      mode: result.mode,
      timestamp: result.timestamp,
    };
    const next = [entry, ...history].slice(0, 20);
    setHistory(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    toast.success("Saved to your device.");
  };

  const downloadPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("TriSense Heal Patch — Scan Report", 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated: ${new Date(result.timestamp).toLocaleString()}`, 14, 30);
    doc.text(`Mode: ${result.mode === "real" ? "Real image analysis" : "Simulation"}`, 14, 36);

    doc.setFontSize(14);
    doc.setTextColor(20);
    doc.text(`Status: ${result.status.toUpperCase()}`, 14, 50);
    doc.setFontSize(13);
    doc.text(`Result: ${result.label}`, 14, 60);

    doc.setFontSize(11);
    doc.setTextColor(60);
    const detailLines = doc.splitTextToSize(result.detail, 180);
    doc.text(detailLines, 14, 72);

    doc.setFontSize(12);
    doc.setTextColor(20);
    doc.text("Recommendation:", 14, 100);
    doc.setFontSize(11);
    doc.setTextColor(60);
    const recLines = doc.splitTextToSize(result.recommendation, 180);
    doc.text(recLines, 14, 108);

    doc.setFontSize(11);
    doc.setTextColor(20);
    doc.text("Sensor Scores:", 14, 140);
    doc.setTextColor(60);
    doc.text(`Anthocyanin (pH): ${result.scores.pink.toFixed(1)}%`, 14, 148);
    doc.text(`Curcumin (Bacterial): ${result.scores.yellow.toFixed(1)}%`, 14, 155);
    doc.text(`Hydrogel (Moisture): ${result.scores.cyan.toFixed(1)}%`, 14, 162);

    doc.save(`trisense-scan-${Date.now()}.pdf`);
    toast.success("Report downloaded.");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20" data-testid="scan-page">
      <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">
        Patch analysis
      </div>
      <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight">
        Scan your patch
      </h1>
      <p className="mt-4 text-slate-600 max-w-2xl">
        Upload a photo of your TriSense patch or use your device camera. Our
        algorithm analyses pixel color distributions across all three sensor
        zones and reports a status in seconds.
      </p>

      <div className="mt-12 grid lg:grid-cols-5 gap-6 lg:gap-8">
        {/* LEFT: Upload / Camera */}
        <div className="lg:col-span-3 space-y-6">
          <div
            className="border-2 border-dashed border-teal-300 bg-teal-50/40 rounded-3xl p-6 sm:p-10 relative overflow-hidden min-h-[360px] flex flex-col items-center justify-center"
            data-testid="scan-area"
          >
            {cameraActive ? (
              <div className="w-full">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full max-h-[400px] rounded-2xl bg-black"
                  data-testid="camera-video"
                />
                <div className="mt-4 flex gap-3 justify-center">
                  <Button onClick={captureFromCamera} className="rounded-full bg-teal-600 hover:bg-teal-700" data-testid="capture-button">
                    Capture
                  </Button>
                  <Button variant="outline" onClick={stopCamera} className="rounded-full" data-testid="stop-camera-button">
                    Cancel
                  </Button>
                </div>
              </div>
            ) : imageSrc ? (
              <div className="w-full">
                <img src={imageSrc} alt="Patch preview" className="w-full max-h-[400px] object-contain rounded-2xl" data-testid="image-preview" />
                <div className="mt-4 flex flex-wrap gap-3 justify-center">
                  <Button onClick={runAnalysis} disabled={analyzing} className="rounded-full bg-teal-600 hover:bg-teal-700 px-6" data-testid="analyze-button">
                    {analyzing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                    Analyze Patch
                  </Button>
                  <Button variant="outline" onClick={reset} className="rounded-full" data-testid="reset-button">
                    <RotateCcw className="w-4 h-4 mr-2" /> Reset
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 rounded-2xl bg-teal-100 flex items-center justify-center mb-4">
                  <Upload className="w-7 h-7 text-teal-700" />
                </div>
                <div className="font-heading text-xl text-slate-900 font-medium">
                  Upload or capture a patch
                </div>
                <p className="text-sm text-slate-600 mt-2 max-w-md">
                  Best results in good lighting with the patch centered.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 justify-center">
                  <Button onClick={() => fileInputRef.current?.click()} className="rounded-full bg-teal-600 hover:bg-teal-700" data-testid="upload-button">
                    <Upload className="w-4 h-4 mr-2" /> Upload Image
                  </Button>
                  <Button variant="outline" onClick={startCamera} className="rounded-full" data-testid="open-camera-button">
                    <Camera className="w-4 h-4 mr-2" /> Use Camera
                  </Button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  className="hidden"
                  data-testid="file-input"
                />
              </>
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Simulation card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8" data-testid="simulation-card">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mb-1">No image?</div>
                <h3 className="font-heading text-xl font-medium text-slate-900">Run a simulation</h3>
                <p className="text-sm text-slate-600 mt-1">Demonstrates a randomized clinical scenario for exhibition.</p>
              </div>
              <Button onClick={runSimulation} disabled={analyzing} variant="outline" className="rounded-full" data-testid="simulate-button">
                {analyzing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                Simulate Scan
              </Button>
            </div>
          </div>
        </div>

        {/* RIGHT: Result */}
        <div className="lg:col-span-2">
          <ResultCard analyzing={analyzing} result={result} onSave={saveResult} onDownload={downloadPDF} />
          {history.length > 0 && (
            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6" data-testid="history-card">
              <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mb-3">Saved Scans</div>
              <ul className="space-y-2">
                {history.slice(0, 5).map((h) => (
                  <li key={h.id} className="flex items-center justify-between text-sm">
                    <span className={`w-2 h-2 rounded-full ${h.status === "normal" ? "bg-emerald-500" : h.status === "alert" ? "bg-yellow-500" : "bg-pink-500"}`} />
                    <span className="flex-1 px-3 truncate text-slate-700">{h.label}</span>
                    <span className="text-xs text-slate-400">{new Date(h.timestamp).toLocaleDateString()}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultCard({ analyzing, result, onSave, onDownload }) {
  if (analyzing) {
    return (
      <div className="rounded-3xl bg-white border border-slate-200 p-8 min-h-[400px] flex flex-col items-center justify-center" data-testid="result-loading">
        <div className="relative w-24 h-24 rounded-full bg-teal-50 flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
        </div>
        <div className="mt-6 font-heading text-xl text-slate-900 font-medium">Analysing color zones…</div>
        <p className="text-sm text-slate-500 mt-2">Sampling pixels across all three biosensors.</p>
      </div>
    );
  }
  if (!result) {
    return (
      <div className="rounded-3xl bg-white border border-slate-200 p-8 min-h-[400px] flex flex-col items-center justify-center text-center" data-testid="result-empty">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
          <Sparkles className="w-6 h-6 text-slate-500" />
        </div>
        <div className="font-heading text-xl text-slate-900 font-medium">Awaiting scan</div>
        <p className="text-sm text-slate-500 mt-2">Your analysis result will appear here.</p>
      </div>
    );
  }

  const statusStyles = {
    normal: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", icon: <CheckCircle2 className="w-5 h-5" /> },
    alert: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200", icon: <AlertTriangle className="w-5 h-5" /> },
    critical: { bg: "bg-pink-50", text: "text-pink-700", border: "border-pink-200", icon: <ShieldAlert className="w-5 h-5" /> },
  }[result.status];

  return (
    <div className={`rounded-3xl bg-white border-2 ${statusStyles.border} p-6 sm:p-8`} data-testid="result-card">
      <div className={`inline-flex items-center gap-2 ${statusStyles.bg} ${statusStyles.text} px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.15em]`}>
        {statusStyles.icon} {result.status}
      </div>
      <h3 className="mt-4 font-heading text-2xl font-medium text-slate-900">{result.label}</h3>
      <p className="text-sm text-slate-600 mt-3 leading-relaxed">{result.detail}</p>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <ScoreBar label="pH" value={result.scores.pink} color="bg-pink-500" />
        <ScoreBar label="Bacterial" value={result.scores.yellow} color="bg-yellow-500" />
        <ScoreBar label="Moisture" value={result.scores.cyan} color="bg-cyan-500" />
      </div>

      <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
        <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mb-1">Recommendation</div>
        <div className="text-sm text-slate-700 leading-relaxed">{result.recommendation}</div>
      </div>

      <div className="mt-6 flex gap-2">
        <Button onClick={onSave} variant="outline" className="rounded-full flex-1" data-testid="save-result-button">
          <Save className="w-4 h-4 mr-2" /> Save
        </Button>
        <Button onClick={onDownload} className="rounded-full flex-1 bg-teal-600 hover:bg-teal-700" data-testid="download-pdf-button">
          <Download className="w-4 h-4 mr-2" /> PDF Report
        </Button>
      </div>

      <div className="mt-3 text-[10px] uppercase tracking-[0.2em] text-slate-400 text-center">
        {result.mode === "real" ? "Real image analysis" : "Simulated result"}
      </div>
    </div>
  );
}

function ScoreBar({ label, value, color }) {
  const pct = Math.min(100, Math.max(2, value * 2));
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.15em] font-bold text-slate-400 mb-1">{label}</div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
      </div>
      <div className="text-xs font-medium text-slate-700 mt-1">{value.toFixed(1)}%</div>
    </div>
  );
}
