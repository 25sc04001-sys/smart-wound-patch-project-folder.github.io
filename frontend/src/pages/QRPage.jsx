import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Html5Qrcode } from "html5-qrcode";
import { Camera, QrCode, Square, ExternalLink, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function QRPage() {
  const scannerRef = useRef(null);
  const html5QrRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const siteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/scan`
      : "";

  useEffect(() => {
    return () => {
      stopScanner();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startScanner = async () => {
    try {
      const elementId = "qr-reader-region";
      const qr = new Html5Qrcode(elementId);
      html5QrRef.current = qr;
      setScanning(true);
      setResult(null);
      await qr.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decodedText) => {
          setResult(decodedText);
          stopScanner();
        },
        () => { /* scan errors ignored */ }
      );
    } catch (e) {
      setScanning(false);
      toast.error("Could not start camera. Please grant camera permission.");
    }
  };

  const stopScanner = async () => {
    const qr = html5QrRef.current;
    html5QrRef.current = null;
    setScanning(false);
    if (qr) {
      try { await qr.stop(); } catch { /* ignore */ }
      try { await qr.clear(); } catch { /* ignore */ }
    }
  };

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy link.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20" data-testid="qr-page">
      <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">QR access</div>
      <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight max-w-3xl">
        Scan or share via QR.
      </h1>
      <p className="mt-4 text-slate-600 max-w-2xl">
        Point your phone camera at the QR code below to open the scan tool
        instantly — perfect for exhibition booths and demos.
      </p>

      <div className="mt-14 grid lg:grid-cols-2 gap-8">
        {/* Static QR */}
        <div className="rounded-3xl border border-slate-200 bg-white p-8 lg:p-10 text-center" data-testid="static-qr-card">
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">Open scan tool</div>
          <h3 className="font-heading text-2xl font-medium text-slate-900">Scan to begin</h3>
          <p className="text-sm text-slate-600 mt-2 max-w-sm mx-auto">
            Visitors can scan this QR to launch the patch analyzer on their own device.
          </p>
          <div className="mt-8 inline-block p-6 bg-teal-50 rounded-3xl">
            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <QRCodeSVG
                value={siteUrl || "https://trisense.example.com/scan"}
                size={220}
                bgColor="#ffffff"
                fgColor="#0F766E"
                level="M"
                includeMargin={false}
              />
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-700 break-all max-w-sm mx-auto">
            <ExternalLink className="w-4 h-4 text-teal-600 flex-shrink-0" />
            <span className="truncate">{siteUrl}</span>
            <button
              onClick={copyUrl}
              className="ml-1 p-1.5 rounded-lg hover:bg-slate-100 flex-shrink-0"
              data-testid="copy-url-button"
              aria-label="Copy URL"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
            </button>
          </div>
        </div>

        {/* QR Scanner */}
        <div className="rounded-3xl border border-slate-200 bg-white p-8 lg:p-10" data-testid="qr-scanner-card">
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">Read a QR</div>
          <h3 className="font-heading text-2xl font-medium text-slate-900">Scan a code</h3>
          <p className="text-sm text-slate-600 mt-2">
            Use this device's camera to read patch QR codes (each patch can be uniquely tagged).
          </p>

          <div
            id="qr-reader-region"
            ref={scannerRef}
            className={`mt-6 rounded-2xl overflow-hidden bg-slate-900 ${scanning ? "" : "min-h-[260px] flex items-center justify-center"}`}
            data-testid="qr-reader-region"
          >
            {!scanning && (
              <div className="text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                  <QrCode className="w-7 h-7 text-teal-300" />
                </div>
                <div className="text-white font-heading text-lg">Camera idle</div>
                <p className="text-sm text-slate-400 mt-1 max-w-xs mx-auto">
                  Tap "Start Scanner" to begin reading codes.
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 flex gap-3">
            {!scanning ? (
              <Button onClick={startScanner} className="rounded-full bg-teal-600 hover:bg-teal-700 flex-1" data-testid="start-scanner-button">
                <Camera className="w-4 h-4 mr-2" /> Start Scanner
              </Button>
            ) : (
              <Button onClick={stopScanner} variant="outline" className="rounded-full flex-1" data-testid="stop-scanner-button">
                <Square className="w-4 h-4 mr-2" /> Stop
              </Button>
            )}
          </div>

          {result && (
            <div className="mt-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200" data-testid="qr-result">
              <div className="text-xs uppercase tracking-[0.2em] font-bold text-emerald-700 mb-1">Scanned</div>
              <div className="text-sm text-slate-800 break-all">{result}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
