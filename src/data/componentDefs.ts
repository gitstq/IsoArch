import type { IsoComponentDef, ComponentCategory } from '../types';

export const componentDefs: IsoComponentDef[] = [
  // Network
  { type: 'server', label: 'Server', category: 'network', width: 1, depth: 1, height: 1.5 },
  { type: 'database', label: 'Database', category: 'network', width: 1, depth: 1, height: 1.2 },
  { type: 'load-balancer', label: 'Load Balancer', category: 'network', width: 1, depth: 1, height: 1 },
  { type: 'firewall', label: 'Firewall', category: 'network', width: 1, depth: 0.5, height: 1 },
  { type: 'router', label: 'Router', category: 'network', width: 1, depth: 1, height: 0.8 },
  { type: 'cloud', label: 'Cloud', category: 'network', width: 1.5, depth: 1.5, height: 1.2 },

  // Kubernetes
  { type: 'pod', label: 'Pod', category: 'kubernetes', width: 1, depth: 1, height: 1 },
  { type: 'service', label: 'Service', category: 'kubernetes', width: 1, depth: 1, height: 0.8 },
  { type: 'deployment', label: 'Deployment', category: 'kubernetes', width: 1, depth: 1, height: 1.2 },
  { type: 'ingress', label: 'Ingress', category: 'kubernetes', width: 1, depth: 1, height: 1 },
  { type: 'configmap', label: 'ConfigMap', category: 'kubernetes', width: 0.8, depth: 0.8, height: 0.6 },
  { type: 'pvc', label: 'PVC', category: 'kubernetes', width: 1, depth: 1, height: 1 },

  // AWS
  { type: 'aws-ec2', label: 'EC2', category: 'aws', width: 1, depth: 1, height: 1.2 },
  { type: 'aws-s3', label: 'S3', category: 'aws', width: 1, depth: 1, height: 1.2 },
  { type: 'aws-lambda', label: 'Lambda', category: 'aws', width: 1, depth: 1, height: 1.2 },
  { type: 'aws-rds', label: 'RDS', category: 'aws', width: 1, depth: 1, height: 1.2 },

  // GCP
  { type: 'gcp-compute', label: 'Compute Engine', category: 'gcp', width: 1, depth: 1, height: 1.2 },
  { type: 'gcp-storage', label: 'Cloud Storage', category: 'gcp', width: 1, depth: 1, height: 1.2 },
  { type: 'gcp-functions', label: 'Cloud Functions', category: 'gcp', width: 1, depth: 1, height: 1.2 },

  // Azure
  { type: 'azure-vm', label: 'VM', category: 'azure', width: 1, depth: 1, height: 1.2 },
  { type: 'azure-blob', label: 'Blob Storage', category: 'azure', width: 1, depth: 1, height: 1.2 },
  { type: 'azure-functions', label: 'Functions', category: 'azure', width: 1, depth: 1, height: 1.2 },

  // Generic
  { type: 'user', label: 'User', category: 'generic', width: 1, depth: 1, height: 1.5 },
  { type: 'api-gateway', label: 'API Gateway', category: 'generic', width: 1, depth: 1, height: 1 },
  { type: 'message-queue', label: 'Message Queue', category: 'generic', width: 1, depth: 1, height: 1 },
  { type: 'cache', label: 'Cache (Redis)', category: 'generic', width: 1, depth: 1, height: 1 },
  { type: 'monitor', label: 'Monitor', category: 'generic', width: 1, depth: 1, height: 1.2 },
];

export const categoryLabels: Record<ComponentCategory, string> = {
  network: 'Network',
  kubernetes: 'Kubernetes',
  aws: 'AWS',
  gcp: 'GCP',
  azure: 'Azure',
  generic: 'Generic',
};

export const categoryColors: Record<ComponentCategory, string> = {
  network: '#3b82f6',
  kubernetes: '#326ce5',
  aws: '#ff9900',
  gcp: '#4285f4',
  azure: '#0078d4',
  generic: '#8b5cf6',
};

export function getComponentsByCategory(category: ComponentCategory): IsoComponentDef[] {
  return componentDefs.filter((d) => d.category === category);
}

export function getDefByType(type: string): IsoComponentDef | undefined {
  return componentDefs.find((d) => d.type === type);
}
