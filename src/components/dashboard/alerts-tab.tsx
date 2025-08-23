'use client';

import { useState } from "react";
import { mockAlerts } from "@/lib/data";
import { Alert as AlertType } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SummarizeAlertsAction } from "./summarize-alerts-action";
import { AlertCircle, FileText, XCircle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

function getBadgeVariant(sensorType: string) {
  switch (sensorType) {
    case "ph":
      return "default";
    case "turbidity":
      return "secondary";
    case "tds":
      return "destructive";
    default:
      return "outline";
  }
}

export function AlertsTab() {
  const [alerts, setAlerts] = useState<AlertType[]>(mockAlerts);

  const handleResolve = (alertId: string) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === alertId ? { ...alert, status: 'resolved' } : alert
      )
    );
  };
  
  const activeCriticalAlerts = alerts.filter(
    alert => alert.status === 'active' && (alert.sensorType === 'tds' || alert.sensorType === 'turbidity' && alert.value > 10)
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {activeCriticalAlerts.length > 0 ? (
           activeCriticalAlerts.map(alert => (
            <Alert key={alert.id} variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Critical: {alert.message} in {alert.locationName}</AlertTitle>
              <AlertDescription>
                Immediate action is required.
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
           ))
        ) : (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertTitle>No Critical Alerts</AlertTitle>
              <AlertDescription>
                The system is operating without any critical issues at the moment.
              </AlertDescription>
            </Alert>
        )}
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Alerts Log</CardTitle>
            <CardDescription>
              A log of all triggered alerts from your sensors.
            </CardDescription>
          </div>
          <SummarizeAlertsAction alerts={alerts} />
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Location</TableHead>
                <TableHead>Sensor</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((alert) => (
                <TableRow key={alert.id} className={cn(alert.status === 'resolved' && 'text-muted-foreground bg-muted/20')}>
                  <TableCell className="font-medium">{alert.locationName}</TableCell>
                  <TableCell>
                    <Badge variant={getBadgeVariant(alert.sensorType)}>
                      {alert.sensorType.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{alert.value}</TableCell>
                  <TableCell>{alert.message}</TableCell>
                   <TableCell>
                     <Badge variant={alert.status === 'active' ? 'destructive' : 'secondary'} className="capitalize">
                      {alert.status}
                     </Badge>
                   </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(alert.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                     <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleResolve(alert.id)}
                      disabled={alert.status === 'resolved'}
                      >
                       {alert.status === 'resolved' ? 'Resolved' : 'Mark as Resolved'}
                     </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
