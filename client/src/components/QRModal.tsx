import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, Printer } from "lucide-react";
import QRCode from "qrcode";

interface QRModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  id: string;
  name: string;
  type: "box" | "item";
}

export function QRModal({ open, onOpenChange, id, name, type }: QRModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    if (open && id) {
      const url = `${window.location.origin}/${type}/${id}`;
      QRCode.toDataURL(url, {
        width: 256,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#ffffff",
        },
      })
        .then(setQrDataUrl)
        .catch(console.error);
    }
  }, [open, id, type]);

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = `${id}-qr.png`;
    link.href = qrDataUrl;
    link.click();
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head><title>QR Code - ${id}</title></head>
          <body style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;margin:0;font-family:system-ui,sans-serif;">
            <h2 style="margin-bottom:1rem;">${name}</h2>
            <img src="${qrDataUrl}" alt="QR Code" style="width:256px;height:256px;"/>
            <p style="margin-top:1rem;color:#666;">${id}</p>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="modal-qr">
        <DialogHeader>
          <DialogTitle className="text-center">{name}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4 py-4">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`QR Code for ${id}`}
              className="rounded-md bg-white p-2"
              width={256}
              height={256}
              data-testid="img-qr-code"
            />
          ) : (
            <div className="flex h-64 w-64 items-center justify-center rounded-md bg-muted">
              <p className="text-sm text-muted-foreground">Generating...</p>
            </div>
          )}
          <p className="font-mono text-sm text-muted-foreground">{id}</p>
          <div className="flex gap-2">
            <Button onClick={handleDownload} data-testid="button-download-qr">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
            <Button variant="outline" onClick={handlePrint} data-testid="button-print-qr">
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
