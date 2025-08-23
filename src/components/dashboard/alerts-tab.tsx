import { mockAlerts } from "@/lib/data"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SummarizeAlertsAction } from "./summarize-alerts-action"
import { AlertCircle, FileText, XCircle } from "lucide-react"

function getBadgeVariant(sensorType: string) {
  switch (sensorType) {
    case 'ph': return 'default';
    case 'turbidity': return 'secondary';
    case 'tds': return 'destructive';
    default: return 'outline';
  }
}

export function AlertsTab() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Critical: Water Leakage Detected</AlertTitle>
          <AlertDescription>
            A significant water leak has been detected in the system. Immediate action is required to prevent water loss and potential damage.
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="destructive">
                <XCircle className="mr-2 h-4 w-4" />
                Stop Water Supply
              </Button>
            </div>
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Critical: Water Contamination Found</AlertTitle>
          <AlertDescription>
            Contaminants have been found in the water supply. The water is unsafe for consumption.
             <div className="mt-4 flex gap-2">
               <Button size="sm" variant="destructive">
                <XCircle className="mr-2 h-4 w-4" />
                Stop Water Supply
              </Button>
              <Button size="sm" variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                Report
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Alerts Log</CardTitle>
            <CardDescription>A log of all triggered alerts from your sensors.</CardDescription>
          </div>
          <SummarizeAlertsAction alerts={mockAlerts} />
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sensor</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Message</TableHead>
                <TableHead className="text-right">Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAlerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell>
                    <Badge variant={getBadgeVariant(alert.sensorType)}>{alert.sensorType.toUpperCase()}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{alert.value}</TableCell>
                  <TableCell>{alert.message}</TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {new Date(alert.timestamp).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
