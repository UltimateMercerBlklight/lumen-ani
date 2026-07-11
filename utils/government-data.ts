import type React from "react";
// Tipos para os dados governamentais

export interface DocumentPart {
  id: string;
  name: string;
}

export interface Document {
  id: string;
  name: string;
  // Batch: se definido, o documento tem múltiplas partes com navegação vertical
  parts?: DocumentPart[];
}

export interface Individual {
  name: string;
  knownAs?: string;
  codename?: string;
  status: string;
  threat: string;
  id: string;
  documents: Document[];
  age?: number;
  birthDate?: string;
  birthPlace?: string;
  occupation?: string;
  nationality?: string;
  height?: string;
  weight?: string;
  bloodType?: string;
  eyeColor?: string;
  hairColor?: string;
  skinColor?: string;
  specializations?: string[];
  clearanceLevel?: string;
  department?: string;
  yearsOfService?: number;
  lastKnownLocation?: string;
  aliases?: string[];
  // Campos customizados adicionais podem ser adicionados aqui
  [key: string]: any; // Permite campos completamente customizados
  // NEW: Custom layout component for this individual's documents
  layoutComponent?: React.ComponentType<{
    individual: Individual;
    documentId: string;
    partId?: string;
  }>;
}

export interface ClassifiedInfo {
  name: string;
  classification: string;
  date: string;
}

export interface Mission {
  code: string;
  name: string;
  status: string;
  success: string;
}

export interface Incident {
  id: string;
  type: string;
  severity: string;
  date: string;
}

export interface DocumentContentPart {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface DocumentContent {
  title: string;
  classification: string;
  department: string;
  date: string;
  signedBy: string;
  content: React.ReactNode;
  // Batch: se definido, o documento tem múltiplas partes
  parts?: DocumentContentPart[];
}
