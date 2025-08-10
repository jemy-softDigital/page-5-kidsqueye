import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Placeholder from "./pages/Placeholder";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/analytics" element={<Placeholder title="Analytics" description="View detailed analytics and reports for your school enrollment and waitlist metrics." />} />
          <Route path="/families" element={<Placeholder title="Families" description="Manage family profiles, contact information, and enrollment history." />} />
          <Route path="/classrooms" element={<Placeholder title="Classrooms" description="Organize classrooms, assign teachers, and manage capacity." />} />
          <Route path="/staff" element={<Placeholder title="Staff Management" description="Manage staff members, roles, and permissions." />} />
          <Route path="/reports" element={<Placeholder title="Reports" description="Generate custom reports for enrollment, revenue, and operational metrics." />} />
          <Route path="/settings" element={<Placeholder title="Settings" description="Configure school settings, notifications, and system preferences." />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
