import { mockThresholds } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SuggestThresholdAction } from "./suggest-threshold-action";
import { mockHistoricalData } from "@/lib/data";

export function SettingsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Alert Thresholds</CardTitle>
        <CardDescription>
          Adjust the thresholds for triggering alerts. Get AI suggestions based on historical data.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="ph_min">pH Level (Min)</Label>
              <div className="flex gap-2">
                <Input id="ph_min" defaultValue={mockThresholds.ph_min} />
                <SuggestThresholdAction sensorType="pH" historicalData={mockHistoricalData.ph} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ph_max">pH Level (Max)</Label>
              <div className="flex gap-2">
                <Input id="ph_max" defaultValue={mockThresholds.ph_max} />
                 <SuggestThresholdAction sensorType="pH" historicalData={mockHistoricalData.ph} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="turbidity_max">Turbidity (Max NTU)</Label>
              <div className="flex gap-2">
                <Input id="turbidity_max" defaultValue={mockThresholds.turbidity_max} />
                <SuggestThresholdAction sensorType="Turbidity" historicalData={mockHistoricalData.turbidity} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tds_max">TDS (Max ppm)</Label>
              <div className="flex gap-2">
                <Input id="tds_max" defaultValue={mockThresholds.tds_max} />
                <SuggestThresholdAction sensorType="TDS" historicalData={mockHistoricalData.tds} />
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
