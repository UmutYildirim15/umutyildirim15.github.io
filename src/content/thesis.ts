export interface ThesisMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ThesisLinkSlot {
  label: string;
  href: string | null;
}

export interface ThesisStudy {
  title: string;
  subtitle: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  depthYear: number;
  problem: string;
  approach: string;
  architectureNote: string;
  result: string;
  whatILearned: string[] | null;
  baselineFps: number;
  optimizedFps: number;
  hardware: string;
  accuracy: string;
  modelName: string;
  metrics: ThesisMetric[];
  tags: string[];
  resources: {
    code: ThesisLinkSlot;
    demoVideo: ThesisLinkSlot;
    pdf: ThesisLinkSlot;
  };
}

export const thesis: ThesisStudy = {
  title: 'Real-Time Pedestrian Detection and Monocular Distance Estimation for ADAS',
  subtitle: 'CNN vs. Vision Transformers · MSc Thesis',
  institution: 'University of Milano-Bicocca',
  location: 'Milan, Italy',
  period: '09/2024 – 09/2026',
  status: 'Graduated',
  depthYear: 2026,
  problem:
    'Driver-assistance perception models need to detect pedestrians and estimate monocular distance fast enough for live road frames, yet the 6.72 FPS baseline leaves large temporal gaps between updates.',
  approach:
    'Compared CNN and Vision Transformer architectures (including SegFormer) for real-time pedestrian detection and monocular distance estimation under ADAS latency constraints.',
  architectureNote:
    'Designed SGDA-Net to accelerate inference throughput while preserving segmentation accuracy across road scenes.',
  result:
    'Raised inference speed from a 6.72 FPS baseline to 45 FPS on 2x T4 GPUs while maintaining comparable accuracy at about 0.83 mIoU.',
  whatILearned: null,
  baselineFps: 6.72,
  optimizedFps: 45,
  hardware: '2x T4 GPUs',
  accuracy: '~0.83 mIoU',
  modelName: 'SGDA-Net',
  metrics: [
    {
      label: 'Baseline speed',
      value: '6.72 FPS',
      detail: 'Initial reference model',
    },
    {
      label: 'SGDA-Net speed',
      value: '45 FPS',
      detail: 'On 2x T4 GPUs',
    },
    {
      label: 'Accuracy',
      value: '~0.83 mIoU',
      detail: 'Comparable to baseline',
    },
  ],
  tags: [
    'SGDA-Net',
    'PyTorch',
    'Computer Vision',
    'CNN',
    'Vision Transformers',
    'SegFormer',
    'Real-Time Inference',
  ],
  resources: {
    code: { label: 'Code', href: null },
    demoVideo: { label: 'Demo video', href: null },
    pdf: {
      label: 'Thesis PDF',
      href: 'https://drive.google.com/file/d/13vHVTJDy_yeEpVfZxQP-sxroYytuClkg/view?usp=sharing',
    },
  },
};
