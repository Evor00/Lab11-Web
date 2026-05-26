"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ProjectForm } from "@/components/ProjectForm"
import { TasksTable } from "@/components/TaskTable"

export default function DashboardPage() {
  // 1. ESTADOS GLOBALMENTE CENTRALIZADOS
  const [projects, setProjects] = useState([
    { id: 1, title: "E-commerce Platform", description: "Plataforma de comercio electrónico con Next.js", status: "En progreso", progress: 65, team: 5, category: "web", priority: "high" },
    { id: 2, title: "Mobile App", description: "Aplicación móvil con React Native", status: "En revisión", progress: 90, team: 3, category: "mobile", priority: "medium" },
    { id: 3, title: "Dashboard Analytics", description: "Panel de análisis con visualizaciones", status: "Planificado", progress: 20, team: 4, category: "web", priority: "low" },
  ])

  const [team, setTeam] = useState([
    { userId: 1, name: "María García", role: "Frontend Developer", email: "maria@example.com", position: "Lead Engineer", birthdate: "1995-04-12", phone: "987654321", projectId: "1", isActive: true },
    { userId: 2, name: "Juan Pérez", role: "Backend Developer", email: "juan@example.com", position: "Senior Dev", birthdate: "1992-08-23", phone: "912345678", projectId: "1", isActive: true },
    { userId: 3, name: "Ana López", role: "UI/UX Designer", email: "ana@example.com", position: "Designer", birthdate: "1998-11-02", phone: "934567890", projectId: "2", isActive: false },
  ])

  const [tasks, setTasks] = useState([
    { id: 1, title: "Implementar autenticación", project: "E-commerce Platform", status: "En progreso", priority: "Alta", assignee: "María García", dueDate: "2025-11-15" },
    { id: 2, title: "Diseñar pantalla de perfil", project: "Mobile App", status: "Pendiente", priority: "Media", assignee: "Ana López", dueDate: "2025-11-20" },
    { id: 3, title: "Configurar CI/CD", project: "Dashboard Analytics", status: "Completado", priority: "Alta", assignee: "Juan Pérez", dueDate: "2025-11-10" },
  ])

  const [activities, setActivities] = useState([
    { user: "María García", action: "completó la tarea", task: "Diseño de UI", time: "Hace 5 min" },
    { user: "Juan Pérez", action: "comentó en", task: "API Backend", time: "Hace 1 hora" },
  ])

  // ESTADOS PARA MODALES INTERACTIVOS
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<any>(null)
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false)

  // METRICAS DINÁMICAS
  const totalProjects = projects.length
  const completedTasks = tasks.filter(t => t.status === "Completado").length
  const activeMembers = team.filter(m => m.isActive).length

  // ACCIONES CRUD PROYECTOS
  const handleAddProject = (newProject: any) => {
    setProjects([...projects, { ...newProject, id: Date.now(), progress: 0, status: "Planificado" }])
    setActivities([{ user: "Tú", action: "creaste un nuevo", task: newProject.title, time: "Justo ahora" }, ...activities])
  }

  const handleDeleteProject = (id: number) => {
    setProjects(projects.filter(p => p.id !== id))
  }

  const handleOpenDetails = (project: any) => {
    setSelectedProject(project)
    setIsDetailsOpen(true)
  }

  // ACCIONES CRUD EQUIPO
  const handleOpenMemberModal = (member: any = null) => {
    if (member) {
      setEditingMember({ ...member })
    } else {
      setEditingMember({ userId: 0, name: "", role: "Frontend Developer", email: "", position: "", birthdate: "", phone: "", projectId: "1", isActive: true })
    }
    setIsMemberModalOpen(true)
  }

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingMember.userId === 0) {
      // Crear nuevo miembro
      setTeam([...team, { ...editingMember, userId: Date.now() }])
    } else {
      // Editar miembro existente
      setTeam(team.map(m => m.userId === editingMember.userId ? editingMember : m))
    }
    setIsMemberModalOpen(false)
    setEditingMember(null)
  }

  const handleDeleteMember = (id: number) => {
    setTeam(team.filter(m => m.userId !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Dashboard de Proyectos</h1>
          <p className="text-slate-600 dark:text-slate-300">Gestiona tus proyectos y tareas con shadcn/ui</p>
          <div className="pt-4">
            <ProjectForm onAddProject={handleAddProject} />
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="projects">Proyectos</TabsTrigger>
            <TabsTrigger value="team">Equipo</TabsTrigger>
            <TabsTrigger value="settings">Configuración</TabsTrigger>
            <TabsTrigger value="tasks">Tareas</TabsTrigger>
          </TabsList>

          {/* Tab: Overview */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Proyectos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalProjects}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tareas Completadas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{completedTasks}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Horas Trabajadas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">324h</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Miembros Activos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{activeMembers}</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Actividad Reciente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activities.map((activity, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <Avatar><AvatarFallback>{activity.user[0]}</AvatarFallback></Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.user}</p>
                        <p className="text-sm text-muted-foreground">{activity.action} <span className="font-medium">{activity.task}</span></p>
                      </div>
                      <div className="text-sm text-muted-foreground">{activity.time}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Projects */}
          <TabsContent value="projects" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Card key={project.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{project.title}</CardTitle>
                        <CardDescription>{project.description}</CardDescription>
                      </div>
                      <Badge variant={project.status === "Completado" ? "default" : project.status === "En revisión" ? "secondary" : "outline"}>
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Progreso</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                          <div className="h-full bg-primary transition-all" style={{ width: `${project.progress}%` }} />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{project.team} miembros</span>
                        <div className="space-x-2">
                          <Button size="sm" variant="ghost" onClick={() => handleOpenDetails(project)}>Ver detalles</Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDeleteProject(project.id)}>Eliminar</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Tab: Tasks */}
          <TabsContent value="tasks" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Gestión de Tareas</CardTitle>
              </CardHeader>
              <CardContent>
                <TasksTable tasks={tasks} setTasks={setTasks} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Team */}
          <TabsContent value="team" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Miembros del Equipo</CardTitle>
                  <CardDescription>Gestiona los miembros de tu equipo y sus roles</CardDescription>
                </div>
                <Button size="sm" onClick={() => handleOpenMemberModal()}>Agregar Miembro</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {team.map((member) => (
                    <div key={member.userId} className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg gap-4 bg-white dark:bg-slate-950">
                      <div className="flex items-center gap-4">
                        <Avatar><AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar>
                        <div>
                          <p className="text-sm font-medium">{member.name} <span className="text-xs text-muted-foreground">({member.position || "Sin cargo"})</span></p>
                          <p className="text-xs text-muted-foreground">{member.role} • {member.email}</p>
                          <p className="text-xs text-slate-400">Tel: {member.phone || "N/A"} | F. Nac: {member.birthdate || "N/A"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 justify-between md:justify-end">
                        <Badge variant={member.isActive ? "default" : "secondary"}>
                          {member.isActive ? "Activo" : "Inactivo"}
                        </Badge>
                        <div className="space-x-2">
                          <Button size="sm" variant="outline" onClick={() => handleOpenMemberModal(member)}>Editar</Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDeleteMember(member.userId)}>Remover</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Settings */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Configuración</CardTitle>
                <CardDescription>Administra las preferencias de tu cuenta</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <Label className="text-base">Notificaciones por Correo</Label>
                      <p className="text-sm text-muted-foreground">Recibe alertas sobre nuevas tareas asignadas.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <Label className="text-base">Reportes Semanales</Label>
                      <p className="text-sm text-muted-foreground">Envía un resumen de actividad a tu correo.</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* MODAL 1: VER DETALLES DE PROYECTO */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Detalles del Proyecto</DialogTitle>
            <DialogDescription>Información detallada del entorno seleccionado.</DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-4 py-2 text-sm">
              <div>
                <span className="font-bold block text-slate-500">Nombre:</span>
                <p className="text-base font-semibold">{selectedProject.title}</p>
              </div>
              <div>
                <span className="font-bold block text-slate-500">Descripción:</span>
                <p>{selectedProject.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-bold block text-slate-500">Categoría:</span>
                  <Badge variant="outline" className="capitalize">{selectedProject.category || "General"}</Badge>
                </div>
                <div>
                  <span className="font-bold block text-slate-500">Prioridad:</span>
                  <Badge variant="destructive" className="capitalize">{selectedProject.priority || "Media"}</Badge>
                </div>
              </div>
              <div>
                <span className="font-bold block text-slate-500">Progreso actual:</span>
                <div className="flex items-center gap-4 mt-1">
                  <div className="w-full bg-secondary h-3 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${selectedProject.progress}%` }} />
                  </div>
                  <span className="font-bold">{selectedProject.progress}%</span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsDetailsOpen(false)}>Cerrar ventana</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL 2: FORMULARIO CRUD DE MIEMBRO DE EQUIPO */}
      <Dialog open={isMemberModalOpen} onOpenChange={setIsMemberModalOpen}>
        <DialogContent className="sm:max-w-[550px]">
          <form onSubmit={handleSaveMember}>
            <DialogHeader>
              <DialogTitle>{editingMember?.userId === 0 ? "Agregar Nuevo Miembro" : "Editar Miembro del Equipo"}</DialogTitle>
              <DialogDescription>Modifica todos los atributos correspondientes al registro.</DialogDescription>
            </DialogHeader>
            {editingMember && (
              <div className="grid gap-4 py-4 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="m-name">Nombre Completo</Label>
                    <Input id="m-name" value={editingMember.name} onChange={(e) => setEditingMember({...editingMember, name: e.target.value})} required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="m-email">Correo</Label>
                    <Input id="m-email" type="email" value={editingMember.email} onChange={(e) => setEditingMember({...editingMember, email: e.target.value})} required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="m-role">Rol</Label>
                    <Select value={editingMember.role} onValueChange={(val) => setEditingMember({...editingMember, role: val})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Frontend Developer">Frontend Developer</SelectItem>
                        <SelectItem value="Backend Developer">Backend Developer</SelectItem>
                        <SelectItem value="UI/UX Designer">UI/UX Designer</SelectItem>
                        <SelectItem value="Project Manager">Project Manager</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="m-pos">Cargo (Position)</Label>
                    <Input id="m-pos" value={editingMember.position} onChange={(e) => setEditingMember({...editingMember, position: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="m-phone">Teléfono</Label>
                    <Input id="m-phone" value={editingMember.phone} onChange={(e) => setEditingMember({...editingMember, phone: e.target.value})} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="m-date">Fecha de Nacimiento</Label>
                    <Input id="m-date" type="date" value={editingMember.birthdate} onChange={(e) => setEditingMember({...editingMember, birthdate: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 items-center pt-2">
                  <div className="grid gap-2">
                    <Label htmlFor="m-project">Proyecto ID Asignado</Label>
                    <Input id="m-project" value={editingMember.projectId} onChange={(e) => setEditingMember({...editingMember, projectId: e.target.value})} />
                  </div>
                  <div className="flex items-center gap-4 mt-6">
                    <Label htmlFor="m-active">¿Está Activo?</Label>
                    <Switch id="m-active" checked={editingMember.isActive} onCheckedChange={(val) => setEditingMember({...editingMember, isActive: val})} />
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsMemberModalOpen(false)}>Cancelar</Button>
              <Button type="submit">Guardar Registro</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}