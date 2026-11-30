export interface HotspotItem {
  id: string;
  title: string;
  category: string;
  position: [number, number, number];
  specs: {
    material: string;
    tolerance: string;
    weight: string;
    testingCycle: string;
    oemStandard: string;
  };
  description: string;
}

export interface SubAssembly {
  id: string;
  name: string;
  role: string;
  explodedOffset: [number, number, number];
  specs: Record<string, string>;
}

export interface RfqFormData {
  fullName: string;
  workEmail: string;
  companyName: string;
  volumeTier: string;
  material: string;
  leadTimeWeeks: number;
  cadFileUrl?: string;
  projectBrief: string;
}
