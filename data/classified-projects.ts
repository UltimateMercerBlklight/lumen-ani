import type { DocumentContentPart } from "@/utils/government-data";
import { RedactedText } from "@/components/redacted-text";

export interface ClassifiedFile {
  id: string;
  name: string;
  classification: "ULTRA-SECRETO" | "SECRETO" | "CONFIDENCIAL";
  date: string;
  department: string;
  signedBy: string;
  parts?: {
    id: string;
    name: string;
  }[];
}

export interface ClassifiedProject {
  id: string;
  name: string;
  classification: "ULTRA-SECRETO" | "SECRETO" | "CONFIDENCIAL";
  files: ClassifiedFile[];
}

export const classifiedProjects: ClassifiedProject[] = [
  {
    id: "projeto-aurora",
    name: "PROJETO AURORA",
    classification: "ULTRA-SECRETO",
    files: [
      {
        id: "overview",
        name: "Visão Geral",
        classification: "ULTRA-SECRETO",
        date: "2024.03.15",
        department: "DEPARTAMENTO DE DEFESA E SEGURANÇA NACIONAL",
        signedBy: "Gen. Marcus Valerius - Diretor de Operações Especiais",
      },
      {
        id: "phase-1",
        name: "Fase 1: Reconhecimento",
        classification: "ULTRA-SECRETO",
        date: "2024.02.10",
        department: "DEPARTAMENTO DE INTELIGÊNCIA",
        signedBy: "Cel. Sarah Chen - Coordenadora de Reconhecimento",
        parts: [
          { id: "objectives", name: "Objetivos" },
          { id: "personnel", name: "Pessoal Designado" },
          { id: "results", name: "Resultados" },
        ],
      },
      {
        id: "phase-2",
        name: "Fase 2: Infiltração",
        classification: "ULTRA-SECRETO",
        date: "2024.03.01",
        department: "DEPARTAMENTO DE OPERAÇÕES ESPECIAIS",
        signedBy: "Maj. Viktor Reyes - Líder de Operações",
      },
    ],
  },
  {
    id: "operacao-eclipse",
    name: "OPERAÇÃO ECLIPSE",
    classification: "SECRETO",
    files: [
      {
        id: "mission-brief",
        name: "Briefing da Missão",
        classification: "SECRETO",
        date: "2024.03.10",
        department: "DEPARTAMENTO DE OPERAÇÕES TÁTICAS",
        signedBy: "Cmdr. Rachel Torres - Coordenadora de Missões",
      },
      {
        id: "status-report",
        name: "Relatório de Status",
        classification: "SECRETO",
        date: "2024.03.12",
        department: "DEPARTAMENTO DE MONITORAMENTO",
        signedBy: "Agente David Park - Analista Sênior",
        parts: [
          { id: "week-1", name: "Semana 1" },
          { id: "week-2", name: "Semana 2" },
          { id: "week-3", name: "Semana 3" },
          { id: "summary", name: "Resumo Final" },
        ],
      },
    ],
  },
  {
    id: "protocolo-sigma",
    name: "PROTOCOLO SIGMA",
    classification: "CONFIDENCIAL",
    files: [
      {
        id: "procedures",
        name: "Procedimentos",
        classification: "CONFIDENCIAL",
        date: "2024.03.05",
        department: "DEPARTAMENTO DE SEGURANÇA",
        signedBy: "Dr. Helena Frost - Chefe de Protocolos",
      },
      {
        id: "emergency-protocols",
        name: "Protocolos de Emergência",
        classification: "CONFIDENCIAL",
        date: "2024.03.06",
        department: "DEPARTAMENTO DE CONTINGÊNCIA",
        signedBy: "Cap. Marcus Webb - Oficial de Emergências",
      },
    ],
  },
  {
    id: "iniciativa-nexus",
    name: "INICIATIVA NEXUS",
    classification: "ULTRA-SECRETO",
    files: [
      {
        id: "project-charter",
        name: "Carta do Projeto",
        classification: "ULTRA-SECRETO",
        date: "2024.02.28",
        department: "DEPARTAMENTO DE PESQUISA AVANÇADA",
        signedBy: "Dr. Amara Okonkwo - Diretora de Pesquisa",
        parts: [
          { id: "background", name: "Histórico" },
          { id: "objectives", name: "Objetivos Estratégicos" },
          { id: "timeline", name: "Cronograma" },
          { id: "resources", name: "Recursos Necessários" },
          { id: "risks", name: "Análise de Riscos" },
        ],
      },
      {
        id: "findings",
        name: "Descobertas Preliminares",
        classification: "ULTRA-SECRETO",
        date: "2024.03.14",
        department: "DEPARTAMENTO DE PESQUISA AVANÇADA",
        signedBy: "Dr. Amara Okonkwo - Diretora de Pesquisa",
      },
    ],
  },
];
