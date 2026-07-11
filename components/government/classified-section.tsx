"use client";

import { useState, useRef, useCallback } from "react";
import { FileLoading } from "@/components/file-loading";
import { ClassifiedUnlockAnimation } from "@/components/classified-unlock-animation";
import { DocumentBatchNavigator } from "@/components/document-batch-navigator";
import { FolderOpen, Folder, FileText, Lock, ShieldAlert, Shield, ShieldCheck } from "lucide-react";
import { classifiedProjects } from "@/data/classified-projects";
import { generateAllClassifiedDocumentsForProject } from "@/data/classified-generators";

interface ClassifiedSectionProps {
  onCloseMobileSidebar?: () => void;
}

type LoadingStage = "idle" | "loading" | "unlocking" | "ready";

export function ClassifiedSection({
  onCloseMobileSidebar,
}: ClassifiedSectionProps) {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [loadingStage, setLoadingStage] = useState<LoadingStage>("idle");
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  // Track which projects have already been loaded
  const [loadedProjects, setLoadedProjects] = useState<Set<string>>(new Set());

  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const handleFileLoadingComplete = useCallback(() => {
    // After file loading, move to unlock animation
    setLoadingStage("unlocking");
  }, []);

  const handleUnlockComplete = useCallback(() => {
    if (selectedProject) {
      setLoadedProjects((prev) => new Set(prev).add(selectedProject));
    }
    setLoadingStage("ready");
  }, [selectedProject]);

  const handleFileClick = (projectId: string, fileId: string) => {
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
    }

    const newFileName = `${projectId}-${fileId}`;
    const isSameProject = projectId === selectedProject;
    const isProjectAlreadyLoaded = loadedProjects.has(projectId);

    setSelectedFile(newFileName);
    setSelectedProject(projectId);

    // Only show loading animations if:
    // 1. It's a different project AND hasn't been loaded before
    // 2. No current selection (first load)
    if ((!isSameProject && !isProjectAlreadyLoaded) || !selectedProject) {
      setLoadingStage("loading");
    } else {
      setLoadingStage("ready");
    }

    onCloseMobileSidebar?.();
  };

  const getClassificationIcon = (classification: string) => {
    switch (classification) {
      case "ULTRA-SECRETO":
        return <ShieldAlert className="w-3 h-3 text-red-500" />;
      case "SECRETO":
        return <Shield className="w-3 h-3 text-orange-500" />;
      case "CONFIDENCIAL":
        return <ShieldCheck className="w-3 h-3 text-yellow-500" />;
      default:
        return <Lock className="w-3 h-3" />;
    }
  };

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case "ULTRA-SECRETO":
        return "border-red-500/50";
      case "SECRETO":
        return "border-orange-500/50";
      case "CONFIDENCIAL":
        return "border-yellow-500/50";
      default:
        return "border-foreground";
    }
  };

  const renderSidebar = () => {
    return (
      <div className="space-y-1">
        <div className="text-xs font-bold text-muted-foreground mb-2 px-2">
          PROJETOS CLASSIFICADOS:
        </div>
        {classifiedProjects.map((project) => (
          <div key={project.id}>
            <button
              onClick={() => toggleExpanded(project.id)}
              className={`w-full text-left px-2 py-2 text-xs font-mono border bg-background hover:bg-muted transition-colors flex items-center justify-between ${getClassificationColor(project.classification)}`}
            >
              <div className="flex items-center gap-2 truncate">
                {getClassificationIcon(project.classification)}
                <span className="truncate uppercase">{project.name}</span>
              </div>
              {expandedItems.has(project.id) ? (
                <FolderOpen className="w-4 h-4 shrink-0" />
              ) : (
                <Folder className="w-4 h-4 shrink-0" />
              )}
            </button>
            {expandedItems.has(project.id) && (
              <div className="ml-4 space-y-1 mt-1">
                {project.files.map((file) => {
                  const isCurrentFile = selectedFile === `${project.id}-${file.id}`;
                  const hasParts = file.parts && file.parts.length > 0;

                  return (
                    <button
                      key={file.id}
                      onClick={() => handleFileClick(project.id, file.id)}
                      className={`w-full text-left px-2 py-1.5 text-xs font-mono border transition-colors flex items-center gap-2 ${
                        isCurrentFile
                          ? "bg-foreground text-background border-foreground"
                          : `bg-background hover:bg-muted ${getClassificationColor(file.classification)}`
                      }`}
                    >
                      {hasParts ? (
                        <FileText className="w-3 h-3 shrink-0" />
                      ) : (
                        <span>→</span>
                      )}
                      <span className="flex-1 truncate">{file.name}</span>
                      {hasParts && (
                        <span className="text-[10px] opacity-60">
                          [{file.parts!.length}]
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderContent = () => {
    // Stage 1: File Loading
    if (loadingStage === "loading" && selectedFile) {
      return (
        <FileLoading
          key={`loading-${selectedFile}`}
          fileName={selectedFile}
          onComplete={handleFileLoadingComplete}
        />
      );
    }

    // Stage 2: Unlock Animation
    if (loadingStage === "unlocking" && selectedFile && selectedProject) {
      const project = classifiedProjects.find((p) => p.id === selectedProject);
      const fileId = selectedFile.replace(`${selectedProject}-`, "");
      const file = project?.files.find((f) => f.id === fileId);

      return (
        <ClassifiedUnlockAnimation
          key={`unlock-${selectedFile}`}
          fileName={file?.name || selectedFile}
          classification={file?.classification}
          onComplete={handleUnlockComplete}
        />
      );
    }

    // Stage 3: Ready - Show document
    if (loadingStage === "ready" && selectedProject && selectedFile) {
      const project = classifiedProjects.find((p) => p.id === selectedProject);
      if (!project) return null;

      const fileId = selectedFile.replace(`${selectedProject}-`, "");
      const documents = generateAllClassifiedDocumentsForProject(project);
      const initialIndex = project.files.findIndex((f) => f.id === fileId);

      return (
        <DocumentBatchNavigator
          documents={documents}
          initialIndex={initialIndex >= 0 ? initialIndex : 0}
          onBack={() => {
            setSelectedFile(null);
            setSelectedProject(null);
            setLoadingStage("idle");
          }}
        />
      );
    }

    // Idle state - no file selected
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Lock className="w-16 h-16 text-muted-foreground" />
          </div>
          <div className="text-xl font-bold text-foreground">
            ARQUIVOS CLASSIFICADOS
          </div>
          <div className="text-sm text-muted-foreground max-w-md">
            Selecione um projeto na barra lateral para acessar os documentos classificados.
            Todos os acessos são registrados e monitorados.
          </div>
          <div className="flex justify-center gap-4 text-xs font-mono text-muted-foreground">
            <div className="flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 text-red-500" />
              ULTRA-SECRETO
            </div>
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3 text-orange-500" />
              SECRETO
            </div>
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-yellow-500" />
              CONFIDENCIAL
            </div>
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
