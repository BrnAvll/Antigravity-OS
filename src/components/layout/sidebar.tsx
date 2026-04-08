"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Wrench, Settings, Package, Users, Menu, LogOut } from "lucide-react";
import { useState } from "react";
import { logout } from "@/app/login/actions";

const navigation = [
  { name: "Painel Geral", href: "/dashboard", icon: LayoutDashboard },
  { name: "Ordens de Serviço", href: "/ordens-servico", icon: Wrench },
  { name: "Peças & Estoque", href: "/inventory", icon: Package },
  { name: "Equipamentos", href: "/machines", icon: Settings },
  { name: "Equipe", href: "/team", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile top nav */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-card border-b border-border flex items-center justify-between px-4 z-50">
        <div className="flex items-center space-x-3">
          <div className="bg-primary p-2 rounded-lg">
            <Wrench className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-foreground">Maintenance</span>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="text-foreground p-2">
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Desktop sidebar */}
      <div className={`
        fixed inset-y-0 left-0 bg-card border-r border-border w-64 transform transition-transform duration-200 ease-in-out z-40
        md:translate-x-0 md:static md:flex md:flex-col
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="hidden md:flex items-center space-x-3 h-20 px-6 border-b border-border">
          <div className="bg-primary p-2 flex items-center justify-center rounded-lg shadow-sm">
            <Wrench className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="font-bold text-xl text-foreground">Maintenance OS</h1>
        </div>

        <nav className="flex-1 py-8 px-4 space-y-2 mt-16 md:mt-0">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`
                  flex items-center px-4 py-4 md:py-3 rounded-lg font-semibold text-lg md:text-base transition-colors
                  ${isActive 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }
                `}
              >
                <item.icon className="mr-3 h-6 w-6 md:h-5 md:w-5" />
                {item.name}
              </a>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <button onClick={() => logout()} className="flex items-center px-4 py-4 md:py-3 w-full rounded-lg font-semibold text-lg md:text-base text-destructive hover:bg-destructive/10 transition-colors">
            <LogOut className="mr-3 h-6 w-6 md:h-5 md:w-5" />
            Sair
          </button>
        </div>
      </div>
      
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
