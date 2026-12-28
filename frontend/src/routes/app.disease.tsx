import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/app/AppShell";
import { PredictionEmpty, ResultCard } from "@/components/app/ResultCard";
import { Button } from "@/components/ui/button";
import { Upload, ImagePlus, ScanLine, Loader2, X } from "lucide-react";
import { motion } from "@/lib/motion";
import { API_BASE_URL } from "@/lib/api";

export const Route = createFileRoute("/app/disease")({
  head: () => ({ meta: [{ title: "Disease Detection — Smart AI Farming" }] }),
  component: DiseasePage,
});

function DiseasePage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ name: string; confidence: number } | null>(null);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file);

    setPreview(url);
    setSelectedFile(file);
    setResult(null);
  };

  const clearPreview = () => {
    setPreview(null);
    setSelectedFile(null);
    setResult(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const analyze = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const response = await fetch(`${API_BASE_URL}/api/ai/disease/predict`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(data?.error || "Disease Detection Failed");
      }

      setResult({
        name: data.disease.split("_").join(" "),
        confidence: data.confidence,
      });
    } catch (error) {
      console.error(error);
      alert("Disease Detection Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pref-stack space-y-8">
      <PageHeader
        eyebrow="Module · Vision"
        eyebrowClassName="text-amber"
        title="Disease Detection"
        description="Upload a clear photo of a leaf. Our vision model returns the most likely disease and its confidence."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="pref-card relative overflow-hidden rounded-2xl glass specular-top p-6">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const f = e.dataTransfer.files?.[0];
                if (f) handleFile(f);
              }}
              onClick={() => {
                if (!preview) inputRef.current?.click();
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && !preview) inputRef.current?.click();
              }}
              className={`relative grid place-items-center rounded-2xl border-2 border-dashed p-10 transition-colors ${
                dragOver ? "border-amber bg-amber/8" : "border-border"
              } ${preview ? "" : "cursor-pointer hover:border-amber/55 hover:bg-amber/[0.04]"}`}
            >
              {preview ? (
                <div className="relative w-full max-w-md">
                  <img src={preview} alt="Leaf preview" className="w-full rounded-xl" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      clearPreview();
                    }}
                    className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-card/90 text-foreground backdrop-blur"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  {loading && (
                    <motion.div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                      <motion.div
                        initial={{ y: "-10%" }}
                        animate={{ y: "110%" }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber to-transparent shadow-[0_0_24px_4px_rgba(229,166,68,0.55)]"
                      />
                    </motion.div>
                  )}
                </div>
              ) : (
                <div className="text-center">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber/12 text-amber ring-1 ring-inset ring-amber/20">
                    <Upload className="h-6 w-6" />
                  </div>
                  <div className="mt-4 text-sm font-medium text-foreground">
                    Drag & drop your leaf image
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">PNG / JPG up to 10MB</div>
                </div>
              )}
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Button variant="outline" className="glass" onClick={() => inputRef.current?.click()}>
                <ImagePlus className="mr-2 h-4 w-4" /> Choose image
              </Button>
              <Button
                disabled={!preview || loading}
                onClick={analyze}
                className="bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Scanning…
                  </>
                ) : (
                  <>
                    <ScanLine className="mr-2 h-4 w-4" />
                    Detect disease
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <ResultCard
            visible={!!result}
            accent="disease"
            label="Detection result"
            value={result?.name}
            meta={result ? `Model confidence in this classification.` : undefined}
          >
            {result && (
              <div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Confidence</span>
                  <span className="font-medium text-foreground tabular-nums">
                    {result.confidence.toFixed(1)}%
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.confidence}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-primary via-water to-leaf"
                  />
                </div>
              </div>
            )}
          </ResultCard>

          {!result && (
            <PredictionEmpty
              accent="disease"
              icon={<ScanLine className="h-5 w-5" />}
              title={preview ? "Ready to scan" : "No leaf image selected"}
              description={
                preview
                  ? "Click Detect disease to analyze the uploaded leaf photo."
                  : "Upload a clear, well-lit leaf photo to run computer-vision diagnosis."
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
