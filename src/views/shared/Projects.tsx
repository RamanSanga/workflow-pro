import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@/lib/router";
import { AppShell } from "@/components/AppShell";
import { admin, auth, projects } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ArrowRight, Briefcase, Calendar, CheckCircle2, Loader2, Plus, Search, Users, AlertTriangle } from "lucide-react";

export default function Projects({ role }: { role: "master_admin" | "admin" | "employee" }) {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [projectList, setProjectList] = useState<any[]>([]);
  const [userList, setUserList] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", members: [] as string[] });

  const canManage = role === "admin" || role === "master_admin";

  const basePath = role === "master_admin" ? "/master-admin" : role === "admin" ? "/admin" : "/employee";

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [profileRes, projectRes, usersRes] = await Promise.all([
        auth.getProfile(),
        projects.getAll(search),
        canManage ? admin.getAllUsers(100, 0) : Promise.resolve({ success: true, data: [] }),
      ]);

      if (profileRes.success) setCurrentUser(profileRes.data);
      if (projectRes.success) setProjectList(projectRes.data || []);
      if (usersRes.success) {
        const profile = profileRes.data;
        setUserList((usersRes.data || []).filter((user: any) => (user._id || user.id) !== (profile?._id || profile?.id)));
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to load projects");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchData, 250);
    return () => clearTimeout(timer);
  }, [search]);

  const selectedMemberSet = useMemo(() => new Set(form.members), [form.members]);

  const toggleMember = (id: string) => {
    setForm((prev) => ({
      ...prev,
      members: selectedMemberSet.has(id) ? prev.members.filter((memberId) => memberId !== id) : [...prev.members, id],
    }));
  };

  const handleCreateProject = async () => {
    if (!form.name.trim()) {
      toast.error("Project name is required");
      return;
    }

    try {
      const res = await projects.create(form);
      if (res.success) {
        toast.success("Project created");
        setIsCreateOpen(false);
        setForm({ name: "", description: "", members: [] });
        fetchData();
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create project");
    }
  };

  const containerVariants: any = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <AppShell
      role={role}
      title="Projects"
      subtitle={canManage ? "Create project workspaces, add members, and connect tasks to each project." : "View projects you belong to and track assigned work."}
      actions={canManage && (
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" /> New Project
        </Button>
      )}
    >
      <div className="space-y-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search projects..." value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>

        {isLoading ? (
          <div className="flex h-[40vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : projectList.length === 0 ? (
          <div className="flex h-[40vh] flex-col items-center justify-center rounded-2xl border border-dashed text-center">
            <Briefcase className="mb-3 h-10 w-10 text-muted-foreground" />
            <h3 className="font-semibold">No projects found</h3>
            <p className="mt-1 text-sm text-muted-foreground">Create a project to start grouping team tasks.</p>
          </div>
        ) : (
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projectList.map((project) => (
              <motion.div variants={itemVariants} key={project._id} className="rounded-lg border bg-background p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-semibold">{project.name}</h3>
                    <p className="mt-1 line-clamp-2 min-h-[40px] text-sm text-muted-foreground">{project.description || "No description added."}</p>
                  </div>
                  <Badge variant="outline">{project.status}</Badge>
                </div>

                <div className="mb-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase text-muted-foreground">
                    <span>Progress</span>
                    <span>{project.progress || 0}%</span>
                  </div>
                  <Progress value={project.progress || 0} className="h-2" />
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-md bg-emerald-50/50 dark:bg-emerald-500/10 p-3">
                    <CheckCircle2 className="mx-auto mb-1 h-4 w-4 text-emerald-500" />
                    <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{project.completedTasks || 0}</p>
                    <p className="text-[10px] uppercase text-emerald-600/70 dark:text-emerald-400/70">Done</p>
                  </div>
                  <div className="rounded-md bg-blue-50/50 dark:bg-blue-500/10 p-3">
                    <Briefcase className="mx-auto mb-1 h-4 w-4 text-blue-500" />
                    <p className="text-sm font-bold text-blue-700 dark:text-blue-400">{project.totalTasks || 0}</p>
                    <p className="text-[10px] uppercase text-blue-600/70 dark:text-blue-400/70">Tasks</p>
                  </div>
                  <div className="rounded-md bg-rose-50/50 dark:bg-rose-500/10 p-3">
                    <AlertTriangle className="mx-auto mb-1 h-4 w-4 text-rose-500" />
                    <p className="text-sm font-bold text-rose-700 dark:text-rose-400">{project.overdueTasks || 0}</p>
                    <p className="text-[10px] uppercase text-rose-600/70 dark:text-rose-400/70">Overdue</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                    <Users className="h-4 w-4" />
                    <span>{project.members?.length || 0} members</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(project.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>

                <Button asChild variant="outline" className="mt-5 w-full gap-2 border-border/50 hover:bg-muted/50">
                  <Link to={`${basePath}/tasks?projectId=${project._id}`}>
                    Open Tasks <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="sm:max-w-[640px]">
          <DialogHeader>
            <DialogTitle>Create Project</DialogTitle>
            <DialogDescription>Project creator becomes the project admin. Add members who can receive and view project tasks.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Project Name</Label>
              <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Website Redesign Sprint" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Goals, scope, and expected deliverables" />
            </div>
            <div className="space-y-2">
              <Label>Members</Label>
              <div className="max-h-56 overflow-y-auto rounded-md border">
                {userList.map((user) => {
                  const id = user._id || user.id;
                  return (
                    <label key={id} className="flex cursor-pointer items-center gap-3 border-b px-3 py-2 last:border-b-0 hover:bg-muted/40">
                      <input type="checkbox" checked={selectedMemberSet.has(id)} onChange={() => toggleMember(id)} />
                      <span className="flex flex-col">
                        <span className="text-sm font-medium">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.role} • {user.team}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateProject}>Create Project</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
