'use server';

import { generateInsightfulReports } from '@/ai/flows/generate-insightful-reports';
import { inventoryItems, salesData } from '@/lib/data';

export async function generateReportAction(): Promise<{
  success: boolean;
  report?: string;
  error?: string;
}> {
  try {
    const result = await generateInsightfulReports({
      inventoryData: JSON.stringify(inventoryItems),
      salesData: JSON.stringify(salesData),
    });
    if (result.report) {
      return { success: true, report: result.report };
    }
    return { success: false, error: 'Failed to generate a valid report.' };
  } catch (error) {
    console.error('Error generating report:', error);
    return { success: false, error: 'An unexpected error occurred while generating the report.' };
  }
}
