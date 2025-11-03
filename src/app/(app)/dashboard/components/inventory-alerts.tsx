import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { inventoryAlerts } from '@/lib/data'
import { cn } from '@/lib/utils'
import { AlertTriangle, Info, XCircle } from 'lucide-react'

const alertIcons = {
  warning: <AlertTriangle className="h-4 w-4" />,
  error: <XCircle className="h-4 w-4" />,
  info: <Info className="h-4 w-4" />,
}

export function InventoryAlerts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {inventoryAlerts.length > 0 ? (
          inventoryAlerts.map((alert) => (
            <Alert
              key={alert.id}
              variant={alert.type === 'error' ? 'destructive' : 'default'}
              className={cn({
                'bg-yellow-50 border-yellow-200 dark:bg-yellow-950 dark:border-yellow-800': alert.type === 'warning',
                'bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800': alert.type === 'info',
              })}
            >
              <div className="flex items-start gap-3">
                <div className={cn('mt-1', {
                  'text-yellow-600 dark:text-yellow-400': alert.type === 'warning',
                  'text-destructive': alert.type === 'error',
                  'text-blue-600 dark:text-blue-400': alert.type === 'info',
                })}>
                  {alertIcons[alert.type]}
                </div>
                <div>
                  <AlertTitle>{alert.title}</AlertTitle>
                  <AlertDescription>
                    {alert.description}
                  </AlertDescription>
                  <p className="text-xs text-muted-foreground mt-2">{alert.date}</p>
                </div>
              </div>
            </Alert>
          ))
        ) : (
          <div className="text-center text-muted-foreground py-8">
            <p>No alerts at the moment.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
