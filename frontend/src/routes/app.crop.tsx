import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageHeader } from "@/components/app/AppShell";
import { Field, FieldGrid, PredictionEmpty, ResultCard, Section } from "@/components/app/ResultCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sprout, Loader2 } from "lucide-react";
import { API_BASE_URL } from "@/lib/api";

export const Route = createFileRoute("/app/crop")({
  head: () => ({ meta: [{ title: "Crop Recommendation — Smart AI Farming" }] }),
  component: CropPage,
});

const FIELDS = [
  ["nitrogen", "Nitrogen (N)", "mg/kg", "e.g. 90"],
  ["phosphorus", "Phosphorus (P)", "mg/kg", "e.g. 42"],
  ["potassium", "Potassium (K)", "mg/kg", "e.g. 43"],
  ["temperature", "Temperature", "°C", "e.g. 25.5"],
  ["humidity", "Humidity", "%", "e.g. 80"],
  ["ph", "pH", "0–14", "e.g. 6.5"],
  ["rainfall", "Rainfall", "mm", "e.g. 200"],
] as const;

function CropPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  return (
    <div className="pref-stack space-y-8">
      <PageHeader
        eyebrow="Module · Crop"
        eyebrowClassName="text-leaf"
        title="Crop Recommendation"
        description="Enter soil and climate inputs to get the AI-recommended crop best suited to your field."
      />

      <form
        onSubmit={async (e: FormEvent<HTMLFormElement>) => {
          e.preventDefault();

          setLoading(true);
          setResult(null);

          const formData = new FormData(e.currentTarget);

          const payload = {
            N: Number(formData.get("nitrogen")),
            P: Number(formData.get("phosphorus")),
            K: Number(formData.get("potassium")),
            temperature: Number(formData.get("temperature")),
            humidity: Number(formData.get("humidity")),
            ph: Number(formData.get("ph")),
            rainfall: Number(formData.get("rainfall")),
          };

          try {
            const response = await fetch(`${API_BASE_URL}/api/ai/crop/predict`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payload),
            });

            if (!response.ok) {
              throw new Error("API Error");
            }

            const data = await response.json();

            setResult(data.recommended_crop);
          } catch (error) {
            console.error("Prediction Error:", error);
            alert("Prediction Failed");
          } finally {
            setLoading(false);
          }
        }}
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="lg:col-span-2">
          <Section
            title="Field inputs"
            description="All fields are required. Values feed into the trained crop model."
            icon={<Sprout className="h-4 w-4 text-leaf" />}
          >
            <FieldGrid>
              {FIELDS.map(([name, label, hint, ph]) => (
                <Field key={name} label={label} hint={hint}>
                  <Input
                    name={name}
                    required
                    type="number"
                    step="any"
                    placeholder={ph}
                    className="h-11 glass"
                  />
                </Field>
              ))}
            </FieldGrid>
            <div className="mt-6 flex justify-end">
              <Button
                disabled={loading}
                className="h-11 bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Predicting…
                  </>
                ) : (
                  <>
                    <Sprout className="mr-2 h-4 w-4" />
                    Recommend crop
                  </>
                )}
              </Button>
            </div>
          </Section>
        </div>

        <div className="space-y-4">
          <ResultCard
            visible={!!result}
            accent="crop"
            label="Recommended crop"
            value={result ?? ""}
            meta="Based on your soil profile and seasonal climate inputs."
          />
          {!result && !loading && (
            <PredictionEmpty
              accent="crop"
              icon={<Sprout className="h-5 w-5" />}
              title="Awaiting field profile"
              description="Enter soil N-P-K, temperature, humidity, pH, and rainfall to receive an AI crop recommendation."
            />
          )}
          {loading && (
            <div className="rounded-2xl glass p-6">
              <div className="h-3 w-1/3 animate-pulse rounded bg-secondary" />
              <div className="mt-3 h-8 w-2/3 animate-pulse rounded bg-secondary" />
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
