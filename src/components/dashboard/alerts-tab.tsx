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
import { Badge } from "@/components/ui/badge"
import { SummarizeAlertsAction } from "./summarize-alerts-action"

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
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Alerts</CardTitle>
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
  )
}
