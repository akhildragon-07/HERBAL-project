"use client";
import { useState } from "react";
import QrReader from "react-qr-reader";
import { useRouter } from "next/navigation";

export default function ScanPage() {
  const [error, setError] = useState("");
  const router = useRouter();

  const handleScan = (data: string | null) => {
    if (data) {
      const batchId = data.split("/").pop();
      router.push(`/batch/${batchId}`);
    }
  };

  const handleError = (err: any) => {
    console.error(err);
    setError("Failed to scan QR code");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-4">Scan Product QR</h1>
      <QrReader delay={300} onError={handleError} onScan
