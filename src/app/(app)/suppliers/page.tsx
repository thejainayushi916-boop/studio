import { SupplierTable } from './components/supplier-table'
import { Button } from '@/components/ui/button'
import { PlusCircle } from 'lucide-react'

export default function SuppliersPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Suppliers</h1>
          <p className="text-muted-foreground">
            Manage your product suppliers.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Supplier
        </Button>
      </div>
      <SupplierTable />
    </div>
  )
}
