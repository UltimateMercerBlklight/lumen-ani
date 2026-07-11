import type { DocumentContent, DocumentContentPart } from "@/utils/government-data";
import { RedactedText } from "@/components/redacted-text";
import type { ClassifiedProject, ClassifiedFile } from "./classified-projects";

/**
 * GERADORES DE CONTEÚDO PARA DOCUMENTOS CLASSIFICADOS
 */

// Gerador de conteúdo para Projeto Aurora
const generateAuroraContent = (fileId: string, partId?: string): React.ReactNode => {
  if (fileId === "overview") {
    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="border-l-2 border-foreground pl-4">
          <div className="text-muted-foreground mb-2">CLASSIFICAÇÃO: ULTRA-SECRETO</div>
          <div className="text-muted-foreground mb-2">
            CÓDIGO DE ACESSO: {Math.random().toString(36).substring(2, 10).toUpperCase()}
          </div>
        </div>
        <div className="space-y-2">
          <div className="font-bold">RESUMO EXECUTIVO:</div>
          <div className="leading-relaxed">
            O Projeto Aurora é uma iniciativa de <RedactedText redacted>OBJETIVO CLASSIFICADO</RedactedText> que 
            visa estabelecer <RedactedText redacted>META ESTRATÉGICA</RedactedText> na região de 
            <RedactedText redacted>LOCALIZAÇÃO</RedactedText>. A operação foi autorizada pelo 
            <RedactedText redacted>AUTORIDADE</RedactedText> em resposta a ameaças identificadas pelo 
            departamento de inteligência.
          </div>
        </div>
        <div className="space-y-2">
          <div className="font-bold">OBJETIVOS PRINCIPAIS:</div>
          <div className="leading-relaxed">
            1. <RedactedText redacted>OBJETIVO 1</RedactedText><br />
            2. <RedactedText redacted>OBJETIVO 2</RedactedText><br />
            3. <RedactedText redacted>OBJETIVO 3</RedactedText><br />
            4. Estabelecer protocolos de <RedactedText redacted>TIPO DE PROTOCOLO</RedactedText>
          </div>
        </div>
        <div className="border-t-2 border-foreground pt-4">
          <div className="text-destructive font-bold">⚠️ ESTE DOCUMENTO É ULTRA-SECRETO</div>
          <div className="text-muted-foreground mt-1">
            Acesso restrito a pessoal com clearance NÍVEL 5 ou superior.
          </div>
        </div>
      </div>
    );
  }

  if (fileId === "phase-1") {
    if (partId === "objectives") {
      return (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">OBJETIVOS DA FASE 1</div>
          <div className="space-y-3">
            <div className="border border-foreground p-3">
              <div className="font-bold mb-2">OBJETIVO PRIMÁRIO:</div>
              <div>Identificar e mapear <RedactedText redacted>ALVOS DE RECONHECIMENTO</RedactedText></div>
            </div>
            <div className="border border-foreground p-3">
              <div className="font-bold mb-2">OBJETIVOS SECUNDÁRIOS:</div>
              <div>• Coletar dados sobre <RedactedText redacted>INFORMAÇÃO 1</RedactedText></div>
              <div>• Estabelecer <RedactedText redacted>TIPO DE REDE</RedactedText></div>
              <div>• Preparar <RedactedText redacted>RECURSOS</RedactedText> para Fase 2</div>
            </div>
          </div>
        </div>
      );
    }
    if (partId === "personnel") {
      return (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">PESSOAL DESIGNADO</div>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-foreground p-3">
                <div className="text-muted-foreground text-[10px]">LÍDER DA EQUIPE</div>
                <div className="font-bold"><RedactedText redacted>NOME CENSURADO</RedactedText></div>
                <div className="text-muted-foreground">ID: AG-<RedactedText redacted>XXXX</RedactedText></div>
              </div>
              <div className="border border-foreground p-3">
                <div className="text-muted-foreground text-[10px]">ESPECIALISTA TÉCNICO</div>
                <div className="font-bold"><RedactedText redacted>NOME CENSURADO</RedactedText></div>
                <div className="text-muted-foreground">ID: TEC-<RedactedText redacted>XXXX</RedactedText></div>
              </div>
            </div>
            <div className="text-muted-foreground mt-4">
              Total de operativos: <RedactedText redacted>NÚMERO</RedactedText> | Status: ATIVO
            </div>
          </div>
        </div>
      );
    }
    if (partId === "results") {
      return (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">RESULTADOS DA FASE 1</div>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Reconhecimento da área <RedactedText redacted>ZONA A</RedactedText> completo</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Identificados <RedactedText redacted>NÚMERO</RedactedText> pontos de interesse</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-500">◐</span>
              <span>Análise de <RedactedText redacted>DADOS</RedactedText> em andamento</span>
            </div>
            <div className="border-t border-foreground pt-3 mt-4">
              <div className="font-bold">AVALIAÇÃO GERAL: SUCESSO</div>
              <div className="text-muted-foreground">Aprovado para prosseguir à Fase 2</div>
            </div>
          </div>
        </div>
      );
    }
    // Default content for phase-1
    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="font-bold">FASE 1: RECONHECIMENTO</div>
        <div className="leading-relaxed">
          Esta fase compreende as operações iniciais de <RedactedText redacted>TIPO DE OPERAÇÃO</RedactedText>.
          Duração estimada: <RedactedText redacted>PERÍODO</RedactedText>.
        </div>
      </div>
    );
  }

  if (fileId === "phase-2") {
    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="font-bold">FASE 2: INFILTRAÇÃO</div>
        <div className="border-l-4 border-destructive pl-4 mb-4">
          <div className="text-destructive font-bold">⚠️ OPERAÇÃO EM ANDAMENTO</div>
        </div>
        <div className="space-y-2">
          <div className="font-bold">STATUS ATUAL:</div>
          <div className="leading-relaxed">
            Equipe posicionada em <RedactedText redacted>LOCALIZAÇÃO</RedactedText>. 
            Aguardando <RedactedText redacted>CONDIÇÃO</RedactedText> para prosseguir.
          </div>
        </div>
        <div className="space-y-2">
          <div className="font-bold">PRÓXIMOS PASSOS:</div>
          <div className="leading-relaxed">
            • Executar <RedactedText redacted>AÇÃO 1</RedactedText><br />
            • Estabelecer <RedactedText redacted>TIPO DE COMUNICAÇÃO</RedactedText><br />
            • Confirmar <RedactedText redacted>OBJETIVO</RedactedText>
          </div>
        </div>
      </div>
    );
  }

  return <div>Conteúdo não encontrado</div>;
};

// Gerador de conteúdo para Operação Eclipse
const generateEclipseContent = (fileId: string, partId?: string): React.ReactNode => {
  if (fileId === "mission-brief") {
    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="font-bold text-lg">BRIEFING DA MISSÃO</div>
        <div className="space-y-3">
          <div className="border border-foreground p-3">
            <div className="text-muted-foreground text-[10px]">CODINOME DA OPERAÇÃO</div>
            <div className="font-bold text-xl">ECLIPSE</div>
          </div>
          <div className="space-y-2">
            <div className="font-bold">SITUAÇÃO:</div>
            <div className="leading-relaxed">
              Inteligência confirmou a presença de <RedactedText redacted>AMEAÇA</RedactedText> na região de 
              <RedactedText redacted>LOCALIZAÇÃO</RedactedText>. Ação imediata é necessária.
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-bold">MISSÃO:</div>
            <div className="leading-relaxed">
              <RedactedText redacted>DESCRIÇÃO DA MISSÃO COMPLETA</RedactedText>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (fileId === "status-report") {
    const weekContents: Record<string, React.ReactNode> = {
      "week-1": (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">RELATÓRIO - SEMANA 1</div>
          <div className="space-y-2">
            <div className="text-muted-foreground">PERÍODO: 01-07/03/2024</div>
            <div className="border border-foreground p-3">
              <div className="font-bold mb-2">ATIVIDADES:</div>
              <div>• Reconhecimento inicial concluído</div>
              <div>• <RedactedText redacted>NÚMERO</RedactedText> contatos estabelecidos</div>
              <div>• Equipamento em posição</div>
            </div>
            <div className="text-green-500">STATUS: DENTRO DO CRONOGRAMA</div>
          </div>
        </div>
      ),
      "week-2": (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">RELATÓRIO - SEMANA 2</div>
          <div className="space-y-2">
            <div className="text-muted-foreground">PERÍODO: 08-14/03/2024</div>
            <div className="border border-foreground p-3">
              <div className="font-bold mb-2">ATIVIDADES:</div>
              <div>• Fase de <RedactedText redacted>OPERAÇÃO</RedactedText> iniciada</div>
              <div>• Incidente menor em <RedactedText redacted>LOCALIZAÇÃO</RedactedText></div>
              <div>• Ajustes no plano realizados</div>
            </div>
            <div className="text-yellow-500">STATUS: PEQUENO ATRASO</div>
          </div>
        </div>
      ),
      "week-3": (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">RELATÓRIO - SEMANA 3</div>
          <div className="space-y-2">
            <div className="text-muted-foreground">PERÍODO: 15-21/03/2024</div>
            <div className="border border-foreground p-3">
              <div className="font-bold mb-2">ATIVIDADES:</div>
              <div>• Objetivos primários alcançados</div>
              <div>• <RedactedText redacted>RESULTADO</RedactedText> confirmado</div>
              <div>• Extração da equipe programada</div>
            </div>
            <div className="text-green-500">STATUS: MISSÃO CUMPRIDA</div>
          </div>
        </div>
      ),
      "summary": (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">RESUMO FINAL</div>
          <div className="space-y-3">
            <div className="border border-green-500 p-3 bg-green-500/10">
              <div className="font-bold text-green-500 mb-2">OPERAÇÃO BEM-SUCEDIDA</div>
              <div>Todos os objetivos principais foram alcançados.</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-foreground p-3">
                <div className="text-[10px] text-muted-foreground">DURAÇÃO TOTAL</div>
                <div className="font-bold">21 dias</div>
              </div>
              <div className="border border-foreground p-3">
                <div className="text-[10px] text-muted-foreground">TAXA DE SUCESSO</div>
                <div className="font-bold text-green-500">94%</div>
              </div>
            </div>
            <div className="text-muted-foreground text-[10px]">
              Relatório completo arquivado sob referência EC-2024-0312
            </div>
          </div>
        </div>
      ),
    };
    
    if (partId && weekContents[partId]) {
      return weekContents[partId];
    }
    
    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="font-bold">RELATÓRIO DE STATUS</div>
        <div className="leading-relaxed">
          Selecione uma semana específica para ver os detalhes do relatório.
        </div>
      </div>
    );
  }

  return <div>Conteúdo não encontrado</div>;
};

// Gerador de conteúdo para Protocolo Sigma
const generateSigmaContent = (fileId: string): React.ReactNode => {
  if (fileId === "procedures") {
    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="font-bold text-lg">PROCEDIMENTOS OPERACIONAIS</div>
        <div className="space-y-3">
          <div className="border border-foreground p-3">
            <div className="font-bold mb-2">1. PROTOCOLO DE COMUNICAÇÃO</div>
            <div className="text-muted-foreground">
              Toda comunicação deve seguir o padrão <RedactedText redacted>CÓDIGO</RedactedText>.
              Frequência de atualização: a cada <RedactedText redacted>PERÍODO</RedactedText>.
            </div>
          </div>
          <div className="border border-foreground p-3">
            <div className="font-bold mb-2">2. PROTOCOLO DE SEGURANÇA</div>
            <div className="text-muted-foreground">
              Acesso restrito a <RedactedText redacted>NÍVEL</RedactedText> ou superior.
              Autenticação de dois fatores obrigatória.
            </div>
          </div>
          <div className="border border-foreground p-3">
            <div className="font-bold mb-2">3. PROTOCOLO DE CONTINGÊNCIA</div>
            <div className="text-muted-foreground">
              Em caso de <RedactedText redacted>EVENTO</RedactedText>, seguir procedimento Delta.
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (fileId === "emergency-protocols") {
    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="font-bold text-lg text-destructive">PROTOCOLOS DE EMERGÊNCIA</div>
        <div className="border-l-4 border-destructive pl-4 mb-4">
          <div className="font-bold">ATENÇÃO: SOMENTE PARA USO EM EMERGÊNCIAS</div>
        </div>
        <div className="space-y-3">
          <div className="border border-destructive p-3">
            <div className="font-bold mb-2 text-destructive">CÓDIGO VERMELHO</div>
            <div>Evacuação imediata. Contato com <RedactedText redacted>CENTRAL</RedactedText>.</div>
          </div>
          <div className="border border-orange-500 p-3">
            <div className="font-bold mb-2 text-orange-500">CÓDIGO LARANJA</div>
            <div>Alerta elevado. Preparar para <RedactedText redacted>AÇÃO</RedactedText>.</div>
          </div>
          <div className="border border-yellow-500 p-3">
            <div className="font-bold mb-2 text-yellow-500">CÓDIGO AMARELO</div>
            <div>Vigilância aumentada. Reportar anomalias.</div>
          </div>
        </div>
      </div>
    );
  }

  return <div>Conteúdo não encontrado</div>;
};

// Gerador de conteúdo para Iniciativa Nexus
const generateNexusContent = (fileId: string, partId?: string): React.ReactNode => {
  if (fileId === "project-charter") {
    const partsContent: Record<string, React.ReactNode> = {
      "background": (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">HISTÓRICO</div>
          <div className="leading-relaxed">
            A Iniciativa Nexus foi concebida em resposta a <RedactedText redacted>EVENTO CATALISADOR</RedactedText> 
            ocorrido em <RedactedText redacted>DATA</RedactedText>. Análises iniciais indicaram a necessidade de 
            <RedactedText redacted>TIPO DE RESPOSTA</RedactedText> para mitigar riscos identificados.
          </div>
          <div className="border border-foreground p-3 mt-4">
            <div className="font-bold mb-2">CONTEXTO:</div>
            <div className="text-muted-foreground">
              Desde <RedactedText redacted>PERÍODO</RedactedText>, observa-se um aumento de <RedactedText redacted>FENÔMENO</RedactedText> 
              que requer atenção especializada.
            </div>
          </div>
        </div>
      ),
      "objectives": (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">OBJETIVOS ESTRATÉGICOS</div>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-2xl font-bold text-muted-foreground">01</span>
              <div className="border-l border-foreground pl-3">
                <div className="font-bold">OBJETIVO PRIMÁRIO</div>
                <div className="text-muted-foreground"><RedactedText redacted>DESCRIÇÃO DO OBJETIVO 1</RedactedText></div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl font-bold text-muted-foreground">02</span>
              <div className="border-l border-foreground pl-3">
                <div className="font-bold">DESENVOLVIMENTO</div>
                <div className="text-muted-foreground"><RedactedText redacted>DESCRIÇÃO DO OBJETIVO 2</RedactedText></div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl font-bold text-muted-foreground">03</span>
              <div className="border-l border-foreground pl-3">
                <div className="font-bold">IMPLEMENTAÇÃO</div>
                <div className="text-muted-foreground"><RedactedText redacted>DESCRIÇÃO DO OBJETIVO 3</RedactedText></div>
              </div>
            </div>
          </div>
        </div>
      ),
      "timeline": (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">CRONOGRAMA</div>
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <span className="w-24 text-muted-foreground">Q1 2024</span>
              <div className="flex-1 h-2 bg-green-500" />
              <span className="text-green-500">COMPLETO</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-24 text-muted-foreground">Q2 2024</span>
              <div className="flex-1 h-2 bg-yellow-500 w-3/4" />
              <span className="text-yellow-500">EM ANDAMENTO</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-24 text-muted-foreground">Q3 2024</span>
              <div className="flex-1 h-2 bg-muted" />
              <span className="text-muted-foreground">PLANEJADO</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-24 text-muted-foreground">Q4 2024</span>
              <div className="flex-1 h-2 bg-muted" />
              <span className="text-muted-foreground">PLANEJADO</span>
            </div>
          </div>
        </div>
      ),
      "resources": (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">RECURSOS NECESSÁRIOS</div>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-foreground p-3">
              <div className="text-[10px] text-muted-foreground">ORÇAMENTO</div>
              <div className="font-bold text-xl"><RedactedText redacted>$XXX.XXX.XXX</RedactedText></div>
            </div>
            <div className="border border-foreground p-3">
              <div className="text-[10px] text-muted-foreground">PESSOAL</div>
              <div className="font-bold text-xl"><RedactedText redacted>XXX</RedactedText> agentes</div>
            </div>
            <div className="border border-foreground p-3">
              <div className="text-[10px] text-muted-foreground">EQUIPAMENTO</div>
              <div className="font-bold"><RedactedText redacted>LISTA</RedactedText></div>
            </div>
            <div className="border border-foreground p-3">
              <div className="text-[10px] text-muted-foreground">INSTALAÇÕES</div>
              <div className="font-bold"><RedactedText redacted>NÚMERO</RedactedText> bases</div>
            </div>
          </div>
        </div>
      ),
      "risks": (
        <div className="space-y-4 font-mono text-xs">
          <div className="font-bold text-lg">ANÁLISE DE RISCOS</div>
          <div className="space-y-3">
            <div className="border border-destructive p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-destructive">RISCO ALTO</span>
                <span className="text-[10px] text-destructive">PROBABILIDADE: 35%</span>
              </div>
              <div className="text-muted-foreground"><RedactedText redacted>DESCRIÇÃO DO RISCO</RedactedText></div>
            </div>
            <div className="border border-orange-500 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-orange-500">RISCO MÉDIO</span>
                <span className="text-[10px] text-orange-500">PROBABILIDADE: 50%</span>
              </div>
              <div className="text-muted-foreground"><RedactedText redacted>DESCRIÇÃO DO RISCO</RedactedText></div>
            </div>
            <div className="border border-yellow-500 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-yellow-500">RISCO BAIXO</span>
                <span className="text-[10px] text-yellow-500">PROBABILIDADE: 15%</span>
              </div>
              <div className="text-muted-foreground"><RedactedText redacted>DESCRIÇÃO DO RISCO</RedactedText></div>
            </div>
          </div>
        </div>
      ),
    };

    if (partId && partsContent[partId]) {
      return partsContent[partId];
    }

    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="font-bold">CARTA DO PROJETO - INICIATIVA NEXUS</div>
        <div className="leading-relaxed">
          Documento oficial que estabelece os parâmetros da Iniciativa Nexus.
          Utilize o índice para navegar entre as seções.
        </div>
      </div>
    );
  }

  if (fileId === "findings") {
    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="font-bold text-lg">DESCOBERTAS PRELIMINARES</div>
        <div className="border-l-4 border-foreground pl-4 mb-4">
          <div className="text-muted-foreground text-[10px]">ATUALIZADO EM: 2024.03.14</div>
        </div>
        <div className="space-y-3">
          <div className="border border-foreground p-3">
            <div className="font-bold mb-2">DESCOBERTA #1</div>
            <div className="text-muted-foreground">
              Análise de <RedactedText redacted>AMOSTRAS</RedactedText> revelou padrões consistentes com 
              <RedactedText redacted>HIPÓTESE INICIAL</RedactedText>.
            </div>
          </div>
          <div className="border border-foreground p-3">
            <div className="font-bold mb-2">DESCOBERTA #2</div>
            <div className="text-muted-foreground">
              Correlação identificada entre <RedactedText redacted>VARIÁVEL A</RedactedText> e 
              <RedactedText redacted>VARIÁVEL B</RedactedText>. Investigação em andamento.
            </div>
          </div>
          <div className="border border-foreground p-3">
            <div className="font-bold mb-2">DESCOBERTA #3</div>
            <div className="text-muted-foreground">
              <RedactedText redacted>DESCOBERTA SENSÍVEL - ACESSO RESTRITO</RedactedText>
            </div>
          </div>
        </div>
        <div className="border-t border-foreground pt-4">
          <div className="text-muted-foreground text-[10px]">
            Próximo relatório previsto para: <RedactedText redacted>DATA</RedactedText>
          </div>
        </div>
      </div>
    );
  }

  return <div>Conteúdo não encontrado</div>;
};

export const generateClassifiedDocuments = (
  project: ClassifiedProject,
  fileId: string,
  partId?: string
): DocumentContent => {
  let content: React.ReactNode;
  const file = project.files.find((f) => f.id === fileId);

  if (!file) {
    content = <div className="font-mono text-xs">Arquivo não encontrado</div>;
    return {
      title: "ERRO",
      classification: "CONFIDENCIAL",
      department: "SISTEMA",
      date: new Date().toISOString().split("T")[0],
      signedBy: "Sistema Automatizado",
      content,
    };
  }

  // Generate content based on project
  switch (project.id) {
    case "projeto-aurora":
      content = generateAuroraContent(fileId, partId);
      break;
    case "operacao-eclipse":
      content = generateEclipseContent(fileId, partId);
      break;
    case "protocolo-sigma":
      content = generateSigmaContent(fileId);
      break;
    case "iniciativa-nexus":
      content = generateNexusContent(fileId, partId);
      break;
    default:
      content = <div className="font-mono text-xs">Projeto não reconhecido</div>;
  }

  // Generate parts if file has parts
  let parts: DocumentContentPart[] | undefined;
  if (file.parts && file.parts.length > 0) {
    parts = file.parts.map((part) => {
      let partContent: React.ReactNode;
      switch (project.id) {
        case "projeto-aurora":
          partContent = generateAuroraContent(fileId, part.id);
          break;
        case "operacao-eclipse":
          partContent = generateEclipseContent(fileId, part.id);
          break;
        case "iniciativa-nexus":
          partContent = generateNexusContent(fileId, part.id);
          break;
        default:
          partContent = <div>Conteúdo da parte não encontrado</div>;
      }
      return {
        id: part.id,
        title: part.name,
        content: partContent,
      };
    });
  }

  return {
    title: file.name,
    classification: file.classification,
    department: file.department,
    date: file.date,
    signedBy: file.signedBy,
    content,
    parts,
  };
};

export const generateAllClassifiedDocumentsForProject = (
  project: ClassifiedProject
): DocumentContent[] => {
  return project.files.map((file) => generateClassifiedDocuments(project, file.id));
};
