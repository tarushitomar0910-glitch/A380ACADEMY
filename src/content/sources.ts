import type { SourceCitation } from '../types';

/**
 * General public aviation references cited across A380 Academy.
 * Educational content stays strictly grounded in publicly available
 * aviation principles and never reproduces proprietary Airbus procedures
 * or operating limitations.
 */
export const SOURCES: Record<string, SourceCitation> = {
  faa_phak: {
    id: 'faa_phak',
    title: 'Pilot’s Handbook of Aeronautical Knowledge (FAA-H-8083-25C)',
    publisher: 'Federal Aviation Administration (FAA)',
    note: 'Publicly available reference for aerodynamics, flight instruments, meteorology, and radio fundamentals.',
    url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak',
  },
  faa_aim: {
    id: 'faa_aim',
    title: 'Aeronautical Information Manual (AIM)',
    publisher: 'Federal Aviation Administration (FAA)',
    note: 'Standard wake turbulence categories ("Heavy"/"Super"), phraseology, and airspace basics.',
    url: 'https://www.faa.gov/air_traffic/publications/atpubs/aim_html/',
  },
  skybrary: {
    id: 'skybrary',
    title: 'SKYbrary Aviation Safety Knowledge Base',
    publisher: 'EUROCONTROL / ICAO / Flight Safety Foundation',
    note: 'Public educational articles on fly-by-wire, ETOPS, crosswind techniques, and aviation automation.',
    url: 'https://skybrary.aero/',
  },
  airbus_public: {
    id: 'airbus_public',
    title: 'Airbus A380 Public Aircraft Characteristics & Press Information',
    publisher: 'Airbus (Public Brochure Data)',
    note: 'High-level public overview of the A380 double-deck layout, four-engine configuration, and wing design. All figures in lessons are rounded/illustrative.',
    url: 'https://www.airbus.com/en/products-services/commercial-aircraft/passenger-aircraft/a380',
  },
  nasa_aero: {
    id: 'nasa_aero',
    title: 'Beginner’s Guide to Aeronautics',
    publisher: 'NASA Glenn Research Center',
    note: 'Clear explanations of lift, drag, thrust, weight, aspect ratio, and jet engine basics.',
    url: 'https://www.grc.nasa.gov/www/k-12/airplane/',
  },
};

export function getSources(ids: string[] = []): SourceCitation[] {
  return ids.map((id) => SOURCES[id]).filter(Boolean);
}
