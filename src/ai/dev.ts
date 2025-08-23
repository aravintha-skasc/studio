import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-thresholds.ts';
import '@/ai/flows/summarize-alerts.ts';
import '@/ai/flows/analyze-sensor-data.ts';
