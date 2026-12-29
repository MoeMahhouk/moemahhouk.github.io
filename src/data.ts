// All site copy that changes over time. The counts in the hero come from these lists.
const forum = 'https://collective.flashbots.net/t';

export const role = 'R&D Team Lead, Confidential Computing';

export const work = [
  {
    label: 'Led',
    title: 'BuilderNet',
    url: 'https://buildernet.org/',
    text: 'The TEE design for its TDX-based launch: Ethereum block building inside minimal confidential VMs.',
  },
  {
    label: 'Leading',
    title: 'Flashbox',
    url: `${forum}/searching-in-tdx/3902`,
    text: 'A TDX confidential VM platform I have led from the first design to production. Searchers run their trading code in it and keep their strategy private, while sensitive order flow stays contained.',
  },
  {
    label: 'Built',
    title: 'Gramine Sealing Key Provider',
    url: 'https://github.com/MoeMahhouk/gramine-sealing-key-provider',
    text: 'An SGX sidecar that gives TDX VMs a sealing key, so they can restart without losing their encrypted state.',
  },
  {
    label: 'Hosted',
    title: 'Flashwares',
    url: `${forum}/flashwares-i-tees-feat-intel-sgx/3405`,
    text: 'A video series I started to help more people build securely on TEEs.',
  },
  {
    label: 'Research',
    title: 'SGXoMeter',
    url: 'https://github.com/MoeMahhouk/SGXoMeter',
    text: 'An open, modular benchmark framework for Intel SGX.',
  },
];

export const exploring = [
  {
    title: 'Agentic sandboxing',
    text: 'How to isolate AI agents properly, and where TEEs do and don’t help.',
  },
  {
    title: 'TDX lab',
    text: 'Hands-on experiments with how Intel TDX behaves in practice, beyond the documentation.',
  },
];

export const articles = [
  { date: '2026-12', title: 'Intel TDX and the December 2026 cryptography announcements: what we know', url: `${forum}/intel-tdx-and-the-december-2026-cryptography-announcements-what-we-know/6172` },
  { date: '2026-12', title: 'Flashbox and the December 2026 cryptography announcements', url: `${forum}/flashbox-and-the-december-2026-cryptography-announcements/6173` },
  { date: '2026-04', title: 'Flashbox Incident Report: April 30, 2026', url: `${forum}/flashbox-incident-report-april-30-2026/5686` },
  { date: '2025-03', title: 'Network-level Censorship: Understanding the Problem', url: `${forum}/network-level-censorship-understanding-the-problem/4769` },
  { date: '2024-12', title: 'Loose SEAL: Enabling Crash-Tolerant TDX Applications', url: `${forum}/loose-seal-enabling-crash-tolerant-tdx-applications-by-utilizing-sgx-sealing-provider-sidecar/4243` },
  { date: '2024-08', title: 'Building Secure Ethereum Blocks on Minimal Intel TDX Confidential VMs', url: `${forum}/building-secure-ethereum-blocks-on-minimal-intel-tdx-confidential-vms/3795` },
  { date: '2024-05', title: 'Flashwares i: TEEs, feat. Intel SGX', url: `${forum}/flashwares-i-tees-feat-intel-sgx/3405` },
];

export const papers = [
  { date: '2025', title: 'Proof of Cloud: Data Center Execution Assurance for Confidential VMs', venue: 'arXiv', url: 'https://arxiv.org/abs/2510.12469' },
  { date: '2025', title: 'Narrowing the Gap between TEEs Threat Model and Deployment Strategies', venue: 'SysTEX ’25', url: 'https://arxiv.org/abs/2506.14964' },
  { date: '2023', title: 'ContractBox: Realizing accountable data sharing on the edge using a small scale blockchain', venue: 'Computer Networks', url: 'https://doi.org/10.1016/j.comnet.2023.109768' },
  { date: '2022', title: 'Towards TEEs with Large Secure Memory and Integrity Protection Against HW Attacks', venue: 'SysTEX ’22', url: 'https://systex22.github.io/papers/systex22-final15.pdf' },
  { date: '2021', title: 'SGXoMeter: Open and Modular Benchmarking for Intel SGX', venue: 'EuroSec ’21', url: 'https://doi.org/10.1145/3447852.3458722' },
];

export const background = [
  { date: '2024 – now', title: 'Flashbots', text: `${role}. Previously Staff and Senior Software Engineer on the TEE work.` },
  { date: '2022 – 2024', title: 'Meta', text: 'Software Engineer, full stack.' },
  { date: '2017 – 2022', title: 'TU Braunschweig', text: 'Research and teaching in trusted execution, cloud security and operating systems.' },
];

export const links = [
  { title: 'Email', url: 'mailto:moe-mahhouk@outlook.com' },
  { title: 'GitHub', url: 'https://github.com/MoeMahhouk' },
  { title: 'LinkedIn', url: 'https://www.linkedin.com/in/moe-mahhouk/' },
  { title: 'Telegram', url: 'https://t.me/moemahhouk' },
];
