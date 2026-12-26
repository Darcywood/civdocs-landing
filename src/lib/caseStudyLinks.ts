const COMPANY_ROUTES: { match: (company: string) => boolean; href: string }[] = [
  { match: (c) => c.includes('glade'), href: '/case-studies/glade-civil' },
  { match: (c) => c.includes('hlm'), href: '/case-studies/hlm-earthworks' },
  { match: (c) => c.includes('jovex'), href: '/case-studies/jovex-group' },
  { match: (c) => c.includes('elev8') || c.includes('elev 8'), href: '/case-studies/elev8-earthworks' },
  { match: (c) => c.includes('bono'), href: '/case-studies/bonos-excavations' },
  { match: (c) => c.includes('campbell'), href: '/case-studies/campbell-earthmoving' },
  { match: (c) => c.includes('rmf'), href: '/case-studies/rmf-concreting-earthworks' },
  { match: (c) => c.includes('fogarty'), href: '/case-studies/fogarty-earthmoving' },
  { match: (c) => c.includes('jal'), href: '/case-studies/jal-civil-earthworks' },
];

export function caseStudyHrefForCompany(company?: string): string | undefined {
  if (!company) return undefined;
  const key = company.toLowerCase();
  return COMPANY_ROUTES.find((entry) => entry.match(key))?.href;
}
