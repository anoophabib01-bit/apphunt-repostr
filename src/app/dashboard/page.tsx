"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@supabase/supabase-js";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "@/components/animations/PageTransition";
import StaggerContainer from "@/components/animations/StaggerContainer";
import { itemVariants } from "@/components/animations/StaggerContainer";
import LoadingSpinner from "@/components/animations/LoadingSpinner";
import SkeletonCard from "@/components/animations/SkeletonCard";
import {
  Video,
  Scissors,
  Film,
  HardDrive,
  Plus,
  ExternalLink,
  Upload,
  Trash2,
  Clock,
  Play,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Clip = {
  id: string;
  title: string;
  duration_seconds: number | null;
  thumbnail_url: string | null;
  video_url: string | null;
  status: string;
  created_at: string;
  project_id: string;
};

type Project = {
  id: string;
  title: string;
  source_url: string | null;
  status: string;
  created_at: string;
  clips: Clip[];
};

type Stats = {
  totalProjects: number;
  totalClips: number;
  videosProcessed: number;
  storageUsed: string;
};

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalProjects: 0,
    totalClips: 0,
    videosProcessed: 0,
    storageUsed: "0 MB",
  });
  const [loading, setLoading] = useState(true);
  const [newUrl, setNewUrl] = useState("");
  const [creating, setCreating] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    try {
      const { data: projData } = await supabase
        .from("video_projects")
        .select("*, clips(*)")
        .order("created_at", { ascending: false });

      const projectsList = (projData ?? []) as Project[];
      setProjects(projectsList);

      const totalClips = projectsList.reduce(
        (sum, p) => sum + (p.clips?.length ?? 0),
        0
      );
      const processed = projectsList.filter((p) => p.status === "completed")
        .length;
      const totalDuration = projectsList.reduce(
        (sum, p) =>
          sum +
          (p.clips ?? []).reduce(
            (s: number, c: Clip) => s + (c.duration_seconds ?? 0),
            0
          ),
        0
      );
      const storageMB = Math.round(totalDuration * 0.15);

      setStats({
        totalProjects: projectsList.length,
        totalClips,
        videosProcessed: processed,
        storageUsed: storageMB > 1024
          ? `${(storageMB / 1024).toFixed(1)} GB`
          : `${storageMB} MB`,
      });
    } catch {
      // table may not exist yet — keep defaults
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    if (!newUrl.trim()) return;
    setCreating(true);
    await supabase
      .from("video_projects")
      .insert({ source_url: newUrl.trim(), title: `Project ${new Date().toLocaleDateString()}`, status: "processing" });
    setNewUrl("");
    setCreating(false);
    loadData();
  }

  async function handleDeleteProject(id: string) {
    await supabase.from("video_projects").delete().eq("id", id);
    loadData();
  }

  async function handleDeleteClip(id: string) {
    await supabase.from("clips").delete().eq("id", id);
    loadData();
  }

  function formatDuration(seconds: number | null) {
    if (!seconds) return "—";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  const selectedProjectData = projects.find((p) => p.id === selectedProject);
  const allClips = selectedProjectData?.clips ?? [];

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-b from-fuchsia-50/40 to-white dark:from-fuchsia-950/20 dark:to-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
                Dashboard
              </h1>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Manage your video projects and AI-generated clips.
              </p>
            </div>
            <button
              onClick={loadData}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-fuchsia-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
          </div>

          {/* New project form */}
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleCreateProject}
            className="mt-6 glass-card rounded-2xl p-5"
          >
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
              Create New Project
            </h2>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <ExternalLink className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="url"
                  required
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="Paste YouTube or Vimeo URL…"
                  className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                />
              </div>
              <div className="relative">
                <Upload className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  id="upload-file"
                />
                <label
                  htmlFor="upload-file"
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:border-fuchsia-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  <Upload className="h-4 w-4" />
                  Upload
                </label>
              </div>
              <button
                type="submit"
                disabled={creating}
                className="flex items-center justify-center gap-2 rounded-xl gradient-fuchsia px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 disabled:opacity-70"
              >
                {creating ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                {creating ? "Creating…" : "Create"}
              </button>
            </div>
          </motion.form>

          {/* Stats grid */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "Total Projects", value: stats.totalProjects, icon: Video, color: "text-fuchsia-500", bg: "bg-fuchsia-50 dark:bg-fuchsia-950/40" },
              { label: "Total Clips", value: stats.totalClips, icon: Scissors, color: "text-pink-500", bg: "bg-pink-50 dark:bg-pink-950/40" },
              { label: "Videos Processed", value: stats.videosProcessed, icon: Film, color: "text-fuchsia-600", bg: "bg-fuchsia-50 dark:bg-fuchsia-950/40" },
              { label: "Storage Used", value: stats.storageUsed, icon: HardDrive, color: "text-pink-600", bg: "bg-pink-50 dark:bg-pink-950/40" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="glass-card rounded-2xl p-5"
              >
                <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${stat.bg}`}>
                  <stat.icon className={`h-4.5 w-4.5 ${stat.color}`} />
                </div>
                <p className="mt-3 text-2xl font-bold text-zinc-900 dark:text-white">
                  {loading ? "…" : stat.value}
                </p>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Main content: projects + clips */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Projects list */}
            <div className="lg:col-span-1">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
                Projects
              </h2>
              {loading ? (
                <div className="mt-3 space-y-3">
                  {[1, 2].map((i) => (
                    <SkeletonCard key={i} lines={2} showImage={false} />
                  ))}
                </div>
              ) : projects.length === 0 ? (
                <EmptyState
                  icon={Video}
                  title="No projects yet"
                  description="Paste a URL above to create your first project."
                />
              ) : (
                <StaggerContainer className="mt-3 space-y-3">
                  {projects.map((project) => (
                    <motion.div
                      key={project.id}
                      variants={itemVariants}
                      onClick={() => setSelectedProject(project.id)}
                      className={`cursor-pointer rounded-2xl border p-4 transition ${
                        selectedProject === project.id
                          ? "border-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-950/30 dark:border-fuchsia-600"
                          : "border-zinc-200 bg-white hover:border-fuchsia-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-fuchsia-700"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                            {project.title}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                            {project.source_url ?? "No URL"}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <StatusBadge status={project.status} />
                            <span className="text-xs text-zinc-400">
                              <Clock className="mr-0.5 inline h-3 w-3" />
                              {new Date(project.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteProject(project.id);
                          }}
                          className="rounded-lg p-1.5 text-zinc-400 transition hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </StaggerContainer>
              )}
            </div>

            {/* Clips panel */}
            <div className="lg:col-span-2">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
                {selectedProject ? "Clips" : "Select a project to view clips"}
              </h2>
              <AnimatePresence mode="wait">
                {selectedProjectData ? (
                  <motion.div
                    key={selectedProject}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3"
                  >
                    {allClips.length === 0 ? (
                      <EmptyState
                        icon={Scissors}
                        title="No clips yet"
                        description="Clips will appear here once your video is processed."
                      />
                    ) : (
                      <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {allClips.map((clip) => (
                          <motion.div
                            key={clip.id}
                            variants={itemVariants}
                            whileHover={{ scale: 1.01 }}
                            className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
                          >
                            {clip.thumbnail_url ? (
                              <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-800">
                                <img
                                  src={clip.thumbnail_url}
                                  alt={clip.title}
                                  className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-lg">
                                    <Play className="h-4 w-4 text-fuchsia-600" />
                                  </div>
                                </div>
                                <span className="absolute bottom-2 right-2 rounded-lg bg-black/70 px-2 py-0.5 text-xs text-white">
                                  {formatDuration(clip.duration_seconds)}
                                </span>
                              </div>
                            ) : (
                              <div className="aspect-video flex items-center justify-center gradient-fuchsia-soft">
                                <Scissors className="h-8 w-8 text-fuchsia-300" />
                              </div>
                            )}
                            <div className="p-4">
                              <p className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                                {clip.title}
                              </p>
                              <div className="mt-2 flex items-center justify-between">
                                <StatusBadge status={clip.status} />
                                <div className="flex items-center gap-1">
                                  {clip.video_url && (
                                    <a
                                      href={clip.video_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="rounded-lg p-1.5 text-zinc-400 transition hover:text-fuchsia-600"
                                    >
                                      <ExternalLink className="h-3.5 w-3.5" />
                                    </a>
                                  )}
                                  <button
                                    onClick={() => handleDeleteClip(clip.id)}
                                    className="rounded-lg p-1.5 text-zinc-400 transition hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </StaggerContainer>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3"
                  >
                    <EmptyState
                      icon={ChevronRight}
                      title="Pick a project"
                      description="Select a project from the list to see its AI-generated clips."
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    processing: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-300",
    completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
    failed: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300",
    pending: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300",
  };
  return (
    <span
      className={`inline-flex items-center rounded-lg px-2 py-0.5 text-xs font-medium ${
        map[status] ?? map.pending
      }`}
    >
      {status}
    </span>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Video;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-3 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 py-12 text-center dark:border-zinc-700"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-fuchsia-soft">
        <Icon className="h-5 w-5 text-fuchsia-500" />
      </div>
      <p className="mt-3 text-sm font-semibold text-zinc-900 dark:text-white">
        {title}
      </p>
      <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
        {description}
      </p>
    </motion.div>
  );
}
