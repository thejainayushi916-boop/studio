'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { generateReportAction } from '@/app/actions'
import { Loader2, Sparkles } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

export function ReportGenerator() {
  const [report, setReport] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerateReport = async () => {
    setIsLoading(true)
    setError('')
    setReport('')
    const result = await generateReportAction()
    if (result.success && result.report) {
      setReport(result.report)
    } else {
      setError(result.error || 'An unknown error occurred.')
    }
    setIsLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate New Report</CardTitle>
        <CardDescription>
          Click the button to generate a comprehensive report on inventory levels and sales trends using your latest data.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p>Generating your report...</p>
              <p className="text-xs">This may take a moment.</p>
            </div>
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {report && (
            <div className="prose prose-sm dark:prose-invert max-w-none p-6 bg-secondary/50 rounded-lg border">
                <h3 className="font-bold text-lg mb-4">Generated Report</h3>
                <div className="whitespace-pre-wrap text-foreground/90">{report}</div>
            </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerateReport} disabled={isLoading}>
          <Sparkles className="mr-2 h-4 w-4" />
          {isLoading ? 'Generating...' : 'Generate AI Report'}
        </Button>
      </CardFooter>
    </Card>
  )
}
