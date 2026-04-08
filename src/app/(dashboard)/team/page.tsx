import { Users } from "lucide-react";

export default async function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Equipe</h1>
          <p className="text-muted-foreground mt-1">Gerenciamento de técnicos, líderes e acessos.</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-12 text-center shadow-sm flex flex-col items-center justify-center">
        <div className="bg-primary/10 p-3 rounded-full mb-4">
          <Users className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-lg font-medium text-foreground">Módulo em Desenvolvimento</h3>
        <p className="text-muted-foreground mt-2 max-w-md">
          A interface para Cadastro Base de Usuários (turnos, matrículas, nível de acesso) está sendo implementada e será disponibilizada em breve.
        </p>
      </div>
    </div>
  );
}
