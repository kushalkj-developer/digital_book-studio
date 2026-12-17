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
import { ch1UnitsMeasurements } from './class11/ch1UnitsMeasurements';
import { ch2Vector } from './class11/ch2Vector';
import { ch3Kinematics } from './class11/ch3Kinematics';
import { ch4NlmFriction } from './class11/ch4NlmFriction';
import { ch5CircularMotion } from './class11/ch5CircularMotion';
import { ch6WorkPowerEnergy } from './class11/ch6WorkPowerEnergy';
import { ch7CentreOfMass } from './class11/ch7CentreOfMass';
import { ch8Rotation } from './class11/ch8Rotation';
import { ch9Gravitation } from './class11/ch9Gravitation';
import { ch10Elasticity } from './class11/ch10Elasticity';
import { ch11HeatTransfer } from './class11/ch11HeatTransfer';
import { ch12Thermodynamics } from './class11/ch12Thermodynamics';
import { ch13GasLaws } from './class11/ch13GasLaws';
import { ch14SHM } from './class11/ch14SHM';
import { ch15Waves } from './class11/ch15Waves';
import { ch16Fluids } from './class11/ch16Fluids';
import { ch17ErrorMeasurement } from './class11/ch17ErrorMeasurement';

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'skc-physics-11',
    title: 'SKC Physics Crush — Class 11',
    author: 'Saleem Ahmed Sir (PW)',
    subjectCategory: 'Physics',
    subject: 'Physics · JEE / NEET',
    accentColor: '#7c3aed',
    subtitle: 'All 17 Chapters (Part 1 & Part 2) · Complete Theory, SSSQ & #SKC Boxes',
    totalPages: 451,
    pdfAssetKey: 'skc-physics-11',
    bundledPdfManifestUrl: '/assets/pdf-chunks/skc-physics-11/manifest.json',
    bundledPdfUrl: '/assets/aistudio/Skc_11th_All_Chapters_compressed_compressed_b0e03696.pdf',
    bundledVolumes: [
      {
        assetKey: 'skc-physics-11',
        url: '/assets/aistudio/Skc_11th_All_Chapters_compressed_compressed_b0e03696.pdf',
        manifestUrl: '/assets/pdf-chunks/skc-physics-11/manifest.json',
        bundledPdfUrl: '/assets/aistudio/Skc_11th_All_Chapters_compressed_compressed_b0e03696.pdf',
        bundledPdfManifestUrl: '/assets/pdf-chunks/skc-physics-11/manifest.json',
        numPages: 267,
        pageOffset: 0,
        label: 'Class 11 Part 1 (Ch 1–9)'
      },
      {
        assetKey: 'skc-physics-11-part2',
        url: '/assets/aistudio/Skc_11th_All_Chapters_compressed_1__6183f2b2.PDF',
        manifestUrl: '/assets/pdf-chunks/skc-physics-11-part2/manifest.json',
        bundledPdfUrl: '/assets/aistudio/Skc_11th_All_Chapters_compressed_1__6183f2b2.PDF',
        bundledPdfManifestUrl: '/assets/pdf-chunks/skc-physics-11-part2/manifest.json',
        numPages: 184,
        pageOffset: 267,
        label: 'Class 11 Part 2 (Ch 10–17)'
      }
    ],
    chapters: [
      ch1UnitsMeasurements,
      ch2Vector,
      ch3Kinematics,
      ch4NlmFriction,
      ch5CircularMotion,
      ch6WorkPowerEnergy,
      ch7CentreOfMass,
      ch8Rotation,
      ch9Gravitation,
      ch10Elasticity,
      ch11HeatTransfer,
      ch12Thermodynamics,
      ch13GasLaws,
      ch14SHM,
      ch15Waves,
      ch16Fluids,
      ch17ErrorMeasurement
    ]
  },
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
