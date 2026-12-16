import { Book } from '../types/book';
import { ch1Electrostatics } from './ch1Electrostatics';
import { ch2CurrentElectricity } from './ch2CurrentElectricity';
import { ch3Capacitors } from './ch3Capacitors';
import { ch4Magnetism } from './ch4Magnetism';
import { ch5EMI } from './ch5EMI';
import { ch6AlternatingCurrent } from './ch6AlternatingCurrent';
import { ch7EMWaves } from './ch7EMWaves';
import { ch8RayOptics } from './ch8RayOptics';
import { ch9WaveOptics } from './ch9WaveOptics';
import { ch10ModernPhysics } from './ch10ModernPhysics';
import { ch11Semiconductors } from './ch11Semiconductors';

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'skc-physics-12',
    title: 'SKC Physics Crush — Class 12',
    author: 'Saleem Ahmed Sir (PW)',
    subjectCategory: 'Physics',
    subject: 'Physics · JEE / NEET',
    accentColor: '#1d4ed8',
    subtitle: 'All 11 Chapters · Complete Theory, SSSQ & #SKC Boxes',
    totalPages: 346,
    pdfAssetKey: 'skc-physics-12',
    bundledPdfUrl: '/assets/aistudio/Skc_12_compressed_750359a2.pdf',
    bundledPdfManifestUrl: '/assets/pdf-chunks/skc-physics-12/manifest.json',
    chapters: [
      ch1Electrostatics,
      ch2CurrentElectricity,
      ch3Capacitors,
      ch4Magnetism,
      ch5EMI,
      ch6AlternatingCurrent,
      ch7EMWaves,
      ch8RayOptics,
      ch9WaveOptics,
      ch10ModernPhysics,
      ch11Semiconductors
    ]
  }
];

