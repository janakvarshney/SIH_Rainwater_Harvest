import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Droplets, Calculator, History, Info } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "New Assessment",
    url: createPageUrl("Assessment"),
    icon: Calculator,
  },
  {
    title: "History",
    url: createPageUrl("History"),
    icon: History,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-[#F0F2F5]">
         <style>{`
          .animated-gradient {
            background: linear-gradient(-45deg, #e0f7fa, #e8eaf6, #e3f2fd, #f1f8e9);
            background-size: 400% 400%;
            animation: gradient 15s ease infinite;
          }
          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}</style>
        <Sidebar className="border-r border-gray-200/80 bg-white/70 backdrop-blur-xl">
          <SidebarHeader className="border-b border-gray-200/80 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-gray-800 text-lg">RainHarvest</h2>
                <p className="text-xs text-gray-500">Feasibility Tool</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-3">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2">
                Tools
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`hover:bg-blue-100/50 hover:text-blue-600 transition-all duration-200 rounded-md mb-1 relative group ${
                          location.pathname === item.url ? 'bg-blue-100/60 text-blue-700' : 'text-gray-600'
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-3 py-2.5">
                          {location.pathname === item.url && <div className="absolute left-0 top-2 bottom-2 w-1 bg-blue-500 rounded-r-full"></div>}
                          <item.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                          <span className="font-medium text-sm">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-gray-200/80 p-4">
             <div className="bg-white/80 border border-gray-200/80 rounded-lg p-3 text-center">
              <h4 className="font-semibold text-gray-800 mb-1">💧 Make an Impact</h4>
              <p className="text-xs text-gray-500">Assess your potential and contribute to a sustainable future.</p>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white/50 backdrop-blur-xl border-b border-gray-200/80 px-6 py-4 md:hidden">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200" />
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-500" />
                <h1 className="text-lg font-semibold text-gray-900">RainHarvest</h1>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-auto animated-gradient">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}