export const FREE_TOOL_DATA_NOTES = {
  csvToKml:
    'Your CSV is sent to CivDocs servers for conversion, then the KML is returned to your browser. We do not save the CSV or KML in our database. The map preview loads tiles from OpenStreetMap. See the Privacy Policy for details.',
  riskAssessment:
    'Machine details, answers, photos, and contact details are sent to CivDocs servers and stored so we can generate and email the PDF. Machine spec lookup may use an AI provider. See the Privacy Policy for details.',
  capabilityStatement:
    'Your answers, logo, and photos are uploaded to CivDocs servers and stored so we can generate the PDF. An AI provider may help draft the statement from your answers. See the Privacy Policy for details.',
  hub: 'Each free tool handles inputs differently. The CSV to KML converter sends the file to our server for conversion and does not store it. The risk assessment and capability statement tools send your inputs to our servers so we can generate and email the PDF. See the Privacy Policy for details.',
} as const;

const WHS_PREFIXES = [
  '/features/forms-and-safety',
  '/features/prestarts',
  '/features/plant-and-equipment',
];

const PAYROLL_ROUTES = new Set([
  '/features/payroll',
  '/features/timesheets-and-leave',
  '/civil-contractors/timesheets',
  '/integrations/xero/payroll',
]);

export function contentPageNotices(route: string): {
  whs: boolean;
  payroll: boolean;
  trademark: boolean;
} {
  return {
    whs: WHS_PREFIXES.some((prefix) => route === prefix || route.startsWith(`${prefix}/`)),
    payroll: PAYROLL_ROUTES.has(route),
    trademark: route === '/integrations' || route.startsWith('/integrations/'),
  };
}
