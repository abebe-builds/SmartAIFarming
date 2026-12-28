import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/app/AppShell";
import { Field, FieldGrid, PredictionEmpty, ResultCard, Section } from "@/components/app/ResultCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LineChart as LineIcon, Loader2 } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { API_BASE_URL } from "@/lib/api";

export const Route = createFileRoute("/app/yield")({
  head: () => ({ meta: [{ title: "Yield Prediction — Smart AI Farming" }] }),
  component: YieldPage,
});

const CROPS = [
  "Cassava",
  "Maize",
  "Plantains and others",
  "Potatoes",
  "Rice, paddy",
  "Sorghum",
  "Soybeans",
  "Sweet potatoes",
  "Wheat",
  "Yams",
];

function YieldPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  return (
    <div className="pref-stack space-y-8">
      <PageHeader
        eyebrow="Module · Yield"
        eyebrowClassName="text-harvest"
        title="Yield Prediction"
        description="Forecast harvest output using crop, rainfall, pesticide and climate inputs."
      />
      <form
        onSubmit={async (e) => {
          e.preventDefault();

          setLoading(true);
          setResult(null);

          const form = new FormData(e.currentTarget);

          const payload = {
            crop: form.get("crop"),
            rainfall: Number(form.get("rainfall")),
            pesticides: Number(form.get("pesticides")),
            temperature: Number(form.get("temperature")),
          };

          try {
            const response = await fetch(`${API_BASE_URL}/api/ai/yield/predict`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!data.success) {
              throw new Error(data.error);
            }

            setResult(data.predicted_yield);
          } catch (error) {
            console.error(error);
            alert("Yield Prediction Failed");
          } finally {
            setLoading(false);
          }
        }}
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="lg:col-span-2">
          <Section title="Inputs" icon={<LineIcon className="h-4 w-4 text-harvest" />}>
            <FieldGrid>
              <Field label="Crop">
                <Select name="crop" required>
                  <SelectTrigger className="h-11 glass">
                    <SelectValue placeholder="Select crop" />
                  </SelectTrigger>
                  <SelectContent>
                    {CROPS.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Rainfall" hint="mm / year">
                <Input
                  name="rainfall"
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 1200"
                  className="h-11 glass"
                />
              </Field>
              <Field label="Pesticides" hint="tonnes">
                <Input
                  name="pesticides"
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 150"
                  className="h-11 glass"
                />
              </Field>
              <Field label="Temperature" hint="°C avg">
                <Input
                  name="temperature"
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 24"
                  className="h-11 glass"
                />
              </Field>
            </FieldGrid>
            <div className="mt-6 flex justify-end">
              <Button
                disabled={loading}
                className="h-11 bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Forecasting…
                  </>
                ) : (
                  <>
                    <LineIcon className="mr-2 h-4 w-4" />
                    Predict yield
                  </>
                )}
              </Button>
            </div>
          </Section>
        </div>

        <div className="space-y-4">
          <ResultCard
            visible={result !== null}
            accent="yield"
            label="Predicted yield"
            value={
              result !== null ? (
                <>
                  <AnimatedCounter value={result} />{" "}
                  <span className="text-2xl text-muted-foreground">hg/ha</span>
                </>
              ) : (
                ""
              )
            }
            meta="Hectogrammes per hectare, projected for the upcoming season."
          />
          {result === null && (
            <PredictionEmpty
              accent="yield"
              icon={<LineIcon className="h-5 w-5" />}
              title="Awaiting harvest inputs"
              description="Select a crop and enter rainfall, pesticide usage, and average temperature to forecast yield in hg/ha."
            />
          )}
        </div>
      </form>
    </div>
  );
}
