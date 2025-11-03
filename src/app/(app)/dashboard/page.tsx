import { ItemTable } from './components/item-table'
import { InventoryAlerts } from './components/inventory-alerts'

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Real-time overview of your inventory.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ItemTable />
        </div>
        <div className="lg:col-span-2">
          <InventoryAlerts />
        </div>
      </div>
    </div>
  )
}
