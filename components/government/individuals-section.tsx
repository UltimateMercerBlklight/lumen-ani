"use client";

import { useState, useRef, useCallback } from "react";
import { FileLoading } from "@/components/file-loading";
import { DocumentBatchNavigator } from "@/components/document-batch-navigator";
import { FolderOpen, Folder, FileText } from "lucide-react";
import { individuals } from "@/data/individuals";
import { generateIndividualDocuments } from "@/data/document-generators";
import { IndividualsNavigationProvider } from "./contexts/individual-contenxt";

interface IndividualsSectionProps {
  onCloseMobileSidebar?: () => void;
}

export function IndividualsSection({
  onCloseMobileSidebar,
}: IndividualsSectionProps) {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [selectedIndividual, setSelectedIndividual] = useState<string | null>(null);
  const [isLoadingFile, setIsLoadingFile] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  // Track which individuals have already been loaded (to fix the loading bug)
  const [loadedIndividuals, setLoadedIndividuals] = useState<Set<string>>(new Set());

  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const toggleExpanded = (itemName: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemName)) {
      newExpanded.delete(itemName);
    } else {
      newExpanded.add(itemName);
    }
    setExpandedItems(newExpanded);
  };

  const handleLoadingComplete = useCallback(() => {
    if (selectedIndividual) {
      // Mark this individual as loaded
      setLoadedIndividuals(prev => new Set(prev).add(selectedIndividual));
    }
    setIsLoadingFile(false);
  }, [selectedIndividual]);

  const handleIndividualDocumentClick = (
    individualName: string,
    docId: string
  ) => {
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
    }

    const newFileName = `${individualName}-${docId}`;
    
    // Check if we're switching to a different individual or staying on the same one
    const isSameIndividual = individualName === selectedIndividual;
    const isIndividualAlreadyLoaded = loadedIndividuals.has(individualName);

    setSelectedFile(newFileName);
    setSelectedIndividual(individualName);
    
    // Only show loading if:
    // 1. It's a different individual AND they haven't been loaded before
    // OR
    // 2. There's no current selection (first load)
    if (!isSameIndividual && !isIndividualAlreadyLoaded) {
      setIsLoadingFile(true);
    } else if (!selectedIndividual) {
      // First ever selection
      setIsLoadingFile(true);
    }
    // If same individual or already loaded, skip loading animation

    onCloseMobileSidebar?.();
  };

  const renderSidebar = () => {
    return (
      <div className="space-y-1">
        <div className="text-xs font-bold text-muted-foreground mb-2 px-2">
          INDIVÍDUOS:
        </div>
        {individuals.map((individual) => {
          const displayName = individual.knownAs || individual.name;
          return (
            <div key={displayName}>
              <button
                onClick={() => toggleExpanded(displayName)}
                className="w-full text-left px-2 py-2 text-xs font-mono border border-foreground bg-background hover:bg-muted transition-colors flex items-center justify-between"
              >
                <span className="truncate uppercase">{displayName}</span>
                {expandedItems.has(displayName) ? (
                  <FolderOpen className="w-4 h-4 shrink-0" />
                ) : (
                  <Folder className="w-4 h-4 shrink-0" />
                )}
              </button>
              {expandedItems.has(displayName) && (
                <div className="ml-4 space-y-1 mt-1">
                  {individual.documents.map((doc) => {
                    const isCurrentDoc = selectedFile === `${displayName}-${doc.id}`;
                    const hasParts = doc.parts && doc.parts.length > 0;
                    
                    return (
                      <button
                        key={doc.id}
                        onClick={() => handleIndividualDocumentClick(displayName, doc.id)}
                        className={`w-full text-left px-2 py-1.5 text-xs font-mono border border-foreground transition-colors flex items-center gap-2 uppercase ${
                          isCurrentDoc 
                            ? "bg-foreground text-background" 
                            : "bg-background hover:bg-muted"
                        }`}
                      >
                        {hasParts ? (
                          <FileText className="w-3 h-3 shrink-0" />
                        ) : (
                          <span>→</span>
                        )}
                        <span className="flex-1">{doc.name}</span>
                        {hasParts && (
                          <span className="text-[10px] opacity-60">
                            [{doc.parts!.length}]
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderContent = () => {
    if (isLoadingFile) {
      return (
        <FileLoading
          key={selectedFile}
          fileName={selectedFile || ""}
          onComplete={handleLoadingComplete}
        />
      );
    }

    if (selectedIndividual && selectedFile) {
      const documentId = selectedFile.replace(`${selectedIndividual}-`, "");
      const individual = individuals.find(
        (ind) => (ind.knownAs || ind.name) === selectedIndividual
      );
      const initialIndex =
        individual?.documents.findIndex((doc) => doc.id === documentId) ?? 0;

      return (
        <IndividualsNavigationProvider
          onNavigate={handleIndividualDocumentClick}
        >
          <DocumentBatchNavigator
            documents={generateIndividualDocuments(
              selectedIndividual,
              individuals
            )}
            initialIndex={initialIndex}
            onBack={() => {
              setSelectedFile(null);
              setSelectedIndividual(null);
            }}
          />
        </IndividualsNavigationProvider>
      );
    }

    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center space-y-4">
          <div className="text-6xl">📁</div>
          <div className="text-xl font-bold text-foreground">
            SELECIONE UM ARQUIVO
          </div>
          <div className="text-sm text-muted-foreground">
            Escolha um indivíduo na barra lateral para visualizar seus
            documentos
          </div>
        </div>
      </div>
    );
  };

  return {
    sidebar: renderSidebar(),
    content: renderContent(),
  };
}
