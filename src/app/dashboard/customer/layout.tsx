"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  Heart,
  UserRound,
  Menu,
  X,
  LogOut,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

const navigation = [
  {
    name: "My Rentals",
    href: "/dashboard/customer/rentals",
    icon: CalendarDays,
  },
  {
    name: "Favorites",
    href: "/dashboard/customer/favorites",
    icon: Heart,
  },
  {
    name: "Profile",
    href: "/dashboard/customer/profile",
    icon: UserRound,
  },
];

export default function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentPage =
    navigation.find((item) => item.href === pathname)?.name || "Dashboard";

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#1E2022]">
      <Navbar />

      {/* Backdrop overlay when sidebar drawer is open */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/40"
        />
      )}

      {/* Left Slide-out Drawer Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#E9E5DE] bg-white shadow-xl transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#E9E5DE] px-6">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-[#999187]">
              RENTWISE
            </p>
            <h2 className="text-base font-bold">Customer Panel</h2>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-[#77716B] hover:bg-[#F8F7F4]"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-5">
          <p className="mb-3 px-3 text-xs font-semibold tracking-widest text-[#999187]">
            MENU
          </p>

          <nav className="space-y-1.5">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-[#1E2022] text-white shadow-sm"
                      : "text-[#77716B] hover:bg-[#F8F7F4] hover:text-[#1E2022]"
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                  {active && <ChevronRight size={16} className="ml-auto" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-[#E9E5DE] p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#F8F7F4] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9E5DE]">
              <UserRound size={19} />
            </div>
            <div>
              <p className="text-sm font-semibold">Customer</p>
              <p className="text-xs text-[#999187]">Customer Account</p>
            </div>
          </div>

          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#8B4438] hover:bg-[#F8F7F4]"
          >
            <LogOut size={18} />
            Back to Home
          </Link>
        </div>
      </aside>

      {/* Dashboard Sub-Header (aligned with Navbar width) */}
      <div className="border-b border-[#E9E5DE] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-[#E9E5DE] p-2 text-[#1E2022] transition hover:bg-[#F8F7F4]"
              aria-label="Open dashboard menu"
            >
              <Menu size={20} />
            </button>

            <div>
              <p className="text-[11px] leading-tight text-[#999187]">
                Customer Dashboard
              </p>
              <h1 className="text-base font-bold leading-snug">{currentPage}</h1>
            </div>
          </div>

          <Link
            href="/equipment"
            className="flex items-center gap-2 rounded-lg bg-[#1E2022] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#34414A] sm:text-sm"
          >
            <LayoutDashboard size={16} />
            <span className="hidden sm:inline">Browse Equipment</span>
            <span className="sm:hidden">Browse</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
        {children}
      </main>

      <Footer />
    </div>
  );
}