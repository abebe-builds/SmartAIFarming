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
import { CloudSun, FlaskConical, Layers, Loader2 } from "lucide-react";
import { API_BASE_URL } from "@/lib/api";

export const Route = createFileRoute("/app/fertilizer")({
  head: () => ({ meta: [{ title: "Fertilizer Recommendation — Smart AI Farming" }] }),
  component: FertilizerPage,
});

const SOIL = ["Sandy", "Loamy", "Black", "Red", "Clayey"];
const CROPS = [
  "Maize",
  "Sugarcane",
  "Cotton",
  "Tobacco",
  "Paddy",
  "Barley",
  "Wheat",
  "Millets",
  "Oil seeds",
  "Pulses",
  "Ground Nuts",
];

function FertilizerPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  return (
    <div className="pref-stack space-y-8">
      <PageHeader
        eyebrow="Module · Fertilizer"
        eyebrowClassName="text-soil"
        title="Fertilizer Recommendation"
        description="Match the right fertilizer to your soil, crop and nutrient profile."
      />
      <form
        onSubmit={async (e) => {
          e.preventDefault();

          setLoading(true);
          setResult(null);

          const form = new FormData(e.currentTarget);

          const payload = {
            temperature: Number(form.get("temperature")),
            humidity: Number(form.get("humidity")),
            moisture: Number(form.get("moisture")),
            soil_type: form.get("soil_type"),
            crop_type: form.get("crop_type"),
            nitrogen: Number(form.get("nitrogen")),
            potassium: Number(form.get("potassium")),
            phosphorous: Number(form.get("phosphorous")),
          };

          try {
            const response = await fetch(`${API_BASE_URL}/api/ai/fertilizer/predict`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
              throw new Error(data.error || "Prediction Failed");
            }

            setResult(data.fertilizer);
          } catch (error) {
            console.error(error);
            alert("Fertilizer Recommendation Failed");
          } finally {
            setLoading(false);
          }
        }}
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="lg:col-span-2 space-y-4">
          <Section title="Environment" icon={<CloudSun className="h-4 w-4 text-water" />}>
            <FieldGrid>
              <Field label="Temperature" hint="°C">
                <Input
                  name="temperature"
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 28"
                  className="h-11 glass"
                />
              </Field>
              <Field label="Humidity" hint="%">
                <Input
                  name="humidity"
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 65"
                  className="h-11 glass"
                />
              </Field>
              <Field label="Moisture" hint="%">
                <Input
                  name="moisture"
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 40"
                  className="h-11 glass"
                />
              </Field>
            </FieldGrid>
          </Section>

          <Section title="Soil & crop" icon={<Layers className="h-4 w-4 text-soil" />}>
            <FieldGrid>
              <Field label="Soil type">
                <Select name="soil_type" required>
                  <SelectTrigger className="h-11 glass">
                    <SelectValue placeholder="Select soil" />
                  </SelectTrigger>
                  <SelectContent>
                    {SOIL.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Crop type">
                <Select name="crop_type" required>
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
            </FieldGrid>
          </Section>

          <Section title="Nutrient profile" icon={<FlaskConical className="h-4 w-4 text-soil" />}>
            <FieldGrid>
              <Field label="Nitrogen" hint="mg/kg">
                <Input
                  name="nitrogen"
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 37"
                  className="h-11 glass"
                />
              </Field>
              <Field label="Potassium" hint="mg/kg">
                <Input
                  name="potassium"
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 0"
                  className="h-11 glass"
                />
              </Field>
              <Field label="Phosphorous" hint="mg/kg">
                <Input
                  name="phosphorous"
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 0"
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
                    Calculating…
                  </>
                ) : (
                  <>
                    <FlaskConical className="mr-2 h-4 w-4" />
                    Recommend fertilizer
                  </>
                )}
              </Button>
            </div>
          </Section>
        </div>

        <div className="space-y-4">
          <ResultCard
            visible={!!result}
            accent="fertilizer"
            label="Recommended fertilizer"
            value={result ?? ""}
            meta="Optimal product matched to your soil and crop profile."
          />
          {!result && (
            <PredictionEmpty
              accent="fertilizer"
              icon={<FlaskConical className="h-5 w-5" />}
              title="Awaiting soil profile"
              description="Enter climate readings, soil & crop types, and N-P-K values to match the optimal fertilizer."
            />
          )}
        </div>
      </form>
    </div>
  );
}
