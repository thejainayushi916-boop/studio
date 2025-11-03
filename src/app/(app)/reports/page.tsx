import { ReportGenerator } from './components/report-generator'

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reporting &amp; Analytics</h1>
        <p className="text-muted-foreground">
          Generate insightful reports using AI.
        </p>
      </div>
      <ReportGenerator />
    </div>
  )
}
