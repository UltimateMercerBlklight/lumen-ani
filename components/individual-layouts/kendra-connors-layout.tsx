"use client";

import type { Individual } from "@/utils/government-data";
import { SchoolFinalEvaluationDoc } from "./documents/school-final-evaluation-doc";
import { ProfileId } from "./documents/profile-id";

import { kendraConnorsProfileId } from "@/data/profile-id/kendra-connors";
import { kendraConnorsSchoolFinalEvaluationData } from "@/data/school-final-evaluations/kendra-connors";
import { RedactedText } from "@/components/redacted-text";
import { Paper } from "./general-components/paper";
import { PaperHeader } from "./general-components/paper-header";
import { PaperSubject } from "./general-components/paper-subject";
import { SectionPaper } from "./general-components/section-paper";
import { SectionTitle } from "./general-components/section-title";
import { PaperFooter } from "./general-components/paper-footer";

interface LayoutProps {
  individual: Individual;
  documentId: string;
  partId?: string;
}

// Componente de Registros Médicos para teste
const MedicalRecordsDoc = ({ individual }: { individual: Individual }) => {
  return (
    <Paper>
      <PaperHeader
        department="DEPARTAMENTO DE SAÚDE E BEM-ESTAR"
        isHighSecurity={false}
      />
      <PaperSubject
        divisionName="DIVISÃO DE REGISTROS MÉDICOS"
        documentName="HISTÓRICO MÉDICO COMPLETO"
        registry="MR-1243-00098765"
        isHighSecurity={false}
      />
      
      <SectionPaper>
        <SectionTitle>INFORMAÇÕES DO PACIENTE</SectionTitle>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Nome:</span>{" "}
            <span className="font-bold">{individual.name}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Tipo Sanguíneo:</span>{" "}
            <span className="font-bold">{individual.bloodType || "N/A"}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Altura:</span>{" "}
            <span className="font-bold">{individual.height || "N/A"}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Peso:</span>{" "}
            <span className="font-bold">{individual.weight || "N/A"}</span>
          </div>
        </div>
      </SectionPaper>

      <SectionPaper>
        <SectionTitle>HISTÓRICO DE EXAMES</SectionTitle>
        <div className="space-y-3 text-sm">
          <div className="border-l-2 border-foreground pl-3">
            <div className="text-muted-foreground text-xs">15-Vernis-1243</div>
            <div className="font-bold">Exame de Rotina Anual</div>
            <div>Resultado: <span className="text-green-600 dark:text-green-400">APROVADO</span></div>
          </div>
          <div className="border-l-2 border-foreground pl-3">
            <div className="text-muted-foreground text-xs">45-Solaris-1242</div>
            <div className="font-bold">Avaliação de Capacidade Energética</div>
            <div>Nível: <RedactedText redacted>CLASSIFICADO</RedactedText></div>
          </div>
          <div className="border-l-2 border-foreground pl-3">
            <div className="text-muted-foreground text-xs">78-Lunaris-1241</div>
            <div className="font-bold">Exame Psicológico</div>
            <div>Status: Estável</div>
          </div>
        </div>
      </SectionPaper>

      <SectionPaper>
        <SectionTitle>OBSERVAÇÕES MÉDICAS</SectionTitle>
        <div className="text-sm leading-relaxed">
          Paciente apresenta condições físicas dentro da normalidade para sua faixa etária.
          Níveis de energia <RedactedText redacted>DADOS SENSÍVEIS</RedactedText> acima da média.
          Recomenda-se monitoramento contínuo devido a <RedactedText redacted>INFORMAÇÃO RESTRITA</RedactedText>.
        </div>
      </SectionPaper>

      <PaperFooter
        distribution="Uso Interno"
        isHighSecurity={false}
      />
    </Paper>
  );
};

// Parts para o documento de Avaliação Escolar (batch)
const SchoolEvaluationPart1 = () => (
  <Paper>
    <PaperHeader
      department="DEPARTAMENTO DE GESTÃO DE ATIVOS ESPECIAIS"
      isHighSecurity={true}
    />
    <PaperSubject
      divisionName="DIVISÃO DE AVALIAÇÃO E CLASSIFICAÇÃO"
      documentName="AVALIAÇÃO ESCOLAR - SEMESTRE 1"
      registry="RS-1243-00012398-P1"
      isHighSecurity={true}
    />
    
    <SectionPaper>
      <SectionTitle>DESEMPENHO - PRIMEIRO SEMESTRE</SectionTitle>
      <div className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-foreground p-3">
            <div className="text-xs text-muted-foreground mb-1">TEORIA ENERGÉTICA</div>
            <div className="text-2xl font-bold">94</div>
            <div className="text-xs text-green-600 dark:text-green-400">EXCELENTE</div>
          </div>
          <div className="border border-foreground p-3">
            <div className="text-xs text-muted-foreground mb-1">CONTROLE DE MANA</div>
            <div className="text-2xl font-bold">91</div>
            <div className="text-xs text-green-600 dark:text-green-400">EXCELENTE</div>
          </div>
          <div className="border border-foreground p-3">
            <div className="text-xs text-muted-foreground mb-1">COMBATE BÁSICO</div>
            <div className="text-2xl font-bold">88</div>
            <div className="text-xs text-blue-600 dark:text-blue-400">BOM</div>
          </div>
          <div className="border border-foreground p-3">
            <div className="text-xs text-muted-foreground mb-1">ESTRATÉGIA</div>
            <div className="text-2xl font-bold">96</div>
            <div className="text-xs text-green-600 dark:text-green-400">EXCELENTE</div>
          </div>
        </div>
        
        <div className="border-t border-foreground pt-4">
          <div className="font-bold mb-2">OBSERVAÇÕES DO INSTRUTOR:</div>
          <div className="text-muted-foreground leading-relaxed">
            Aluna demonstra aptidão excepcional para manipulação de energia espectral.
            Recomenda-se avançar para módulos intermediários de controle de mana.
            Comportamento exemplar em sala de aula.
          </div>
        </div>
      </div>
    </SectionPaper>

    <PaperFooter
      distribution="Conselho Nacional"
      isHighSecurity={true}
    />
  </Paper>
);

const SchoolEvaluationPart2 = () => (
  <Paper>
    <PaperHeader
      department="DEPARTAMENTO DE GESTÃO DE ATIVOS ESPECIAIS"
      isHighSecurity={true}
    />
    <PaperSubject
      divisionName="DIVISÃO DE AVALIAÇÃO E CLASSIFICAÇÃO"
      documentName="AVALIAÇÃO ESCOLAR - SEMESTRE 2"
      registry="RS-1243-00012398-P2"
      isHighSecurity={true}
    />
    
    <SectionPaper>
      <SectionTitle>DESEMPENHO - SEGUNDO SEMESTRE</SectionTitle>
      <div className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-foreground p-3">
            <div className="text-xs text-muted-foreground mb-1">TEORIA ENERGÉTICA II</div>
            <div className="text-2xl font-bold">97</div>
            <div className="text-xs text-green-600 dark:text-green-400">EXCELENTE</div>
          </div>
          <div className="border border-foreground p-3">
            <div className="text-xs text-muted-foreground mb-1">CONTROLE AVANÇADO</div>
            <div className="text-2xl font-bold">93</div>
            <div className="text-xs text-green-600 dark:text-green-400">EXCELENTE</div>
          </div>
          <div className="border border-foreground p-3">
            <div className="text-xs text-muted-foreground mb-1">COMBATE TÁTICO</div>
            <div className="text-2xl font-bold">90</div>
            <div className="text-xs text-green-600 dark:text-green-400">EXCELENTE</div>
          </div>
          <div className="border border-foreground p-3">
            <div className="text-xs text-muted-foreground mb-1">TRABALHO EM EQUIPE</div>
            <div className="text-2xl font-bold">92</div>
            <div className="text-xs text-green-600 dark:text-green-400">EXCELENTE</div>
          </div>
        </div>
        
        <div className="border-t border-foreground pt-4">
          <div className="font-bold mb-2">PROGRESSO NOTADO:</div>
          <div className="text-muted-foreground leading-relaxed">
            Evolução significativa em combate tático comparado ao primeiro semestre.
            Capacidade de liderança emergente identificada durante exercícios em grupo.
            <RedactedText redacted>INFORMAÇÃO CLASSIFICADA SOBRE HABILIDADES ESPECIAIS</RedactedText>
          </div>
        </div>
      </div>
    </SectionPaper>

    <PaperFooter
      distribution="Conselho Nacional"
      isHighSecurity={true}
    />
  </Paper>
);

const SchoolEvaluationPart3 = ({ individual }: { individual: any }) => (
  <SchoolFinalEvaluationDoc individual={individual} />
);

export const KendraConnorsLayout = ({
  individual,
  documentId,
  partId,
}: LayoutProps) => {
  if (documentId === "profile") {
    return <ProfileId individual={kendraConnorsProfileId} />;
  }

  if (documentId === "school-final-evaluation") {
    // Se tiver partId, renderiza a parte específica
    if (partId === "part-1") {
      return <SchoolEvaluationPart1 />;
    }
    if (partId === "part-2") {
      return <SchoolEvaluationPart2 />;
    }
    if (partId === "part-3") {
      return <SchoolEvaluationPart3 individual={kendraConnorsSchoolFinalEvaluationData} />;
    }
    // Default: mostra a avaliação completa (para compatibilidade)
    return (
      <SchoolFinalEvaluationDoc
        individual={kendraConnorsSchoolFinalEvaluationData}
      />
    );
  }

  if (documentId === "medical-records") {
    return <MedicalRecordsDoc individual={individual} />;
  }

  return <div>Kendra Connors Layout - Documento não encontrado</div>;
};
