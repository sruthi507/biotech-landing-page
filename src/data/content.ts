export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Technology', href: '#technology' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Impact', href: '#impact' },
] as const

export const STATS = [
  { value: 240, suffix: '+', label: 'Clinical trials supported' },
  { value: 98, suffix: '%', label: 'Target binding accuracy' },
  { value: 12, suffix: 'B', label: 'Genomic data points analyzed' },
  { value: 47, suffix: '', label: 'Therapeutic programs in pipeline' },
] as const

export const CAPABILITIES = [
  {
    title: 'Genomic Sequencing',
    description:
      'High-throughput whole-genome and single-cell sequencing pipelines with real-time variant detection.',
    icon: 'dna',
  },
  {
    title: 'Protein Engineering',
    description:
      'De novo protein design and directed evolution for next-generation biologics and enzyme therapeutics.',
    icon: 'protein',
  },
  {
    title: 'CRISPR Delivery',
    description:
      'Precision gene editing with lipid nanoparticle and viral vector delivery systems optimized for in vivo use.',
    icon: 'crispr',
  },
  {
    title: 'AI Drug Discovery',
    description:
      'Machine learning models trained on proprietary molecular datasets to accelerate lead compound identification.',
    icon: 'ai',
  },
  {
    title: 'Biomarker Analytics',
    description:
      'Multi-omics integration to identify predictive biomarkers and stratify patient populations for trials.',
    icon: 'biomarker',
  },
  {
    title: 'Regulatory Science',
    description:
      'End-to-end CMC documentation and FDA/EMA submission support for novel modality therapeutics.',
    icon: 'regulatory',
  },
] as const

export const TECHNOLOGY_ITEMS = [
  {
    title: 'NovaSeq Platform',
    subtitle: 'Next-generation sequencing',
    description:
      'Our proprietary NovaSeq engine processes over 4 million reads per hour with sub-0.1% error rates, enabling rapid genomic profiling at population scale.',
  },
  {
    title: 'HelixFold AI',
    subtitle: 'Structure prediction',
    description:
      'Deep learning models predict 3D protein conformations in seconds, reducing structural biology timelines from months to hours.',
  },
  {
    title: 'CellForge System',
    subtitle: 'Cell therapy manufacturing',
    description:
      'Automated GMP-compliant cell expansion and gene modification workflows with closed-system processing for CAR-T and stem cell therapies.',
  },
] as const
