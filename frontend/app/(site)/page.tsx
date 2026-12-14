"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  MapPin,
  Wrench,
  AlertCircle,
  Upload,
  Send,
  ArrowLeft,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardOverview, {
  DamageReport,
  NotificationItem,
} from "../components/DashboardOverview";
import Footer from "../components/Footer";

export default function Home() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [role, setRole] = useState<"Student" | "Admin">("Student");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Pending" | "In Progress" | "Resolved"
  >("All");
  const [copiedHotlineId, setCopiedHotlineId] = useState<string | null>(null);

  // Dedicated Report Damage page states
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [urgency, setUrgency] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isLoggedIn = window.localStorage.getItem("ssu_logged_in") === "true";
    if (!isLoggedIn) {
      router.replace("/login");
      return;
    }

    const token = window.localStorage.getItem("access_token");
    if (token) {
      fetch("/api/backend/reports", {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.reports && Array.isArray(data.reports) && data.reports.length > 0) {
            setReports(data.reports);
          }
        })
        .catch(() => {});
    }

    const savedRole = window.localStorage.getItem("ssu_role");
    if (savedRole === "Student" || savedRole === "Admin") {
      setRole(savedRole);
    }
    setAuthChecked(true);
  }, [router]);

  const [reports, setReports] = useState<DamageReport[]>([
    {
      id: 1,
      code: "SR-2026-005",
      item: "Projector",
      location: "Room 101",
      description: "Not working properly.",
      status: "Pending",
      date: "Oct 21, 2026",
      urgency: "High",
    },
    {
      id: 2,
      code: "SR-2026-004",
      item: "Chair",
      location: "Library",
      description: "Broken leg.",
      status: "In Progress",
      date: "Oct 20, 2026",
      urgency: "Medium",
    },
    {
      id: 3,
      code: "SR-2026-003",
      item: "Air Conditioner",
      location: "Building B",
      description: "Not cooling.",
      status: "Resolved",
      date: "Oct 18, 2026",
      urgency: "High",
    },
    {
      id: 4,
      code: "SR-2026-002",
      item: "Lights",
      location: "Hallway",
      description: "Flickering light.",
      status: "Resolved",
      date: "Oct 17, 2026",
      urgency: "Low",
    },
    {
      id: 5,
      code: "SR-2026-001",
      item: "Desk",
      location: "Room 103",
      description: "Surface damage.",
      status: "Pending",
      date: "Oct 15, 2026",
      urgency: "Medium",
    },
  ]);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 1,
      title: "Your report #SR-2026-001 is now In Progress.",
      time: "Oct 21, 2026 • 10:30 AM",
      read: false,
    },
    {
      id: 2,
      title: "Maintenance team assigned to Room 101 Projector.",
      time: "Oct 21, 2026 • 09:15 AM",
      read: false,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

    const handleAddReport = async (newReport: DamageReport, file?: File | null) => {
    let savedReport = newReport;
    if (typeof window !== "undefined") {
      const token = window.localStorage.getItem("access_token");
      if (token) {
        try {
          const fd = new FormData();
          fd.append("item", newReport.item);
          fd.append("location", newReport.location);
          fd.append("description", newReport.description);
          fd.append("urgency", newReport.urgency);
          if (file) fd.append("photo", file);

          const res = await fetch("/api/backend/reports", {
            method: "POST",
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: fd,
          });
          if (res.ok) {
            const data = await res.json();
            if (data?.report) savedReport = data.report;
          }
        } catch {}
      }
    }
    setReports((prev) => [savedReport, ...prev.filter((r) => r.id !== savedReport.id)]);
    setNotifications((prev) => [
      {
        id: Date.now(),
        title: `New report ${savedReport.code} submitted (${savedReport.item} - ${savedReport.location}).`,
        time: "Just now",
        read: false,
      },
      ...prev,
    ]);
  };

  const handleDedicatedFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location || !category || !description || !urgency) {
      setFormMessage(
        "Kumpletuhin ang Location, Category, Description, at Urgency."
      );
      return;
    }

    const nextNum = String(reports.length + 6).padStart(3, "0");
    const newReport: DamageReport = {
      id: Date.now(),
      code: `SR-2026-${nextNum}`,
      item: category,
      location,
      description,
      status: "Pending",
      date: "Oct 21, 2026",
      urgency,
      photoName: photoName || undefined,
    };

    handleAddReport(newReport, photoFile);
    setPhotoFile(null);
    setLocation("");
    setCategory("");
    setDescription("");
    setUrgency("");
    setPhotoName("");
    setFormMessage(`Naisumite ang report ${newReport.code}.`);
  };

  const handleStatusChange = (
    id: number,
    newStatus: "Pending" | "In Progress" | "Resolved"
  ) => {

    if (typeof window !== "undefined") {
      const token = window.localStorage.getItem("access_token");
      if (token) {
        fetch(`/api/backend/reports/${id}/status`, {
          method: "PATCH",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }).catch(() => {});
      }
    }
    const target = reports.find((r) => r.id === id);
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
    if (target) {
      setNotifications((prev) => [
        {
          id: Date.now(),
          title: `Report #${target.code} status updated to ${newStatus}.`,
          time: "Just now",
          read: false,
        },
        ...prev,
      ]);
    }
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearReadNotifications = () => {
    setNotifications((prev) => prev.filter((n) => !n.read));
  };

  const handleCopyContact = async (id: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        // ignore clipboard error in restricted browser contexts
      }
    }
    setCopiedHotlineId(id);
    setTimeout(() => setCopiedHotlineId(null), 2000);
  };

  const filteredReports =
    statusFilter === "All"
      ? reports
      : reports.filter((r) => r.status === statusFilter);

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f3efe6] text-[#6b0f14] text-sm font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f3efe6] text-[#2c2523]">
      <Navbar
        role={role}
        setRole={setRole}
        unreadCount={unreadCount}
        onNotificationClick={() => setActiveNav("Notifications")}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <div className="flex flex-1 min-w-0">
        <Sidebar
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          setRole={setRole}
          unreadCount={unreadCount}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onSelectStatusFilter={(filter) => setStatusFilter(filter)}
        />

        <main className="flex-1 p-3 sm:p-4 md:p-6 min-w-0 overflow-x-hidden">
          {activeNav === "Dashboard" || activeNav === "Admin Dashboard" ? (
            <DashboardOverview
              role={role}
              reports={reports}
              notifications={notifications}
              onAddReport={handleAddReport}
              onStatusChange={handleStatusChange}
              onOpenNotifications={() => setActiveNav("Notifications")}
              onOpenReportForm={() => setActiveNav("Report Damage")}
              onOpenReports={() => setActiveNav("Track Reports")}
            />
          ) : activeNav === "Report Damage" ? (
            <div className="max-w-3xl mx-auto space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h1 className="text-lg sm:text-xl font-extrabold text-[#6b0f14]">
                    Submit Facility Damage Report
                  </h1>
                  <p className="text-xs sm:text-sm text-[#5c534e]">
                    Sorsogon State University – Bulan Campus
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveNav("Dashboard")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#e6dfd3] text-xs sm:text-sm font-semibold text-[#6b0f14] hover:bg-[#fbf8f2] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>
              </div>

              <div className="bg-white rounded-xl border border-[#e6dfd3] shadow-xs overflow-hidden">
                <div className="bg-[#6b0f14] text-white px-5 py-3 flex items-center gap-2.5 font-semibold text-sm">
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Report Damage Form</span>
                </div>

                <form
                  onSubmit={handleDedicatedFormSubmit}
                  className="p-5 sm:p-6 space-y-4 text-sm"
                >
                  {formMessage && (
                    <div className="text-xs font-medium px-3.5 py-2.5 rounded-lg bg-[#fbf8f2] border border-[#e6dfd3] text-[#6b0f14]">
                      {formMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-[#2c2523] mb-1.5">
                        Location Selection
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-[#6b0f14]"
                        >
                          <option value="">Select Location</option>
                          <option value="Room 101">Room 101</option>
                          <option value="Library">Library</option>
                          <option value="Building B">Building B</option>
                          <option value="Hallway">Hallway</option>
                          <option value="Room 103">Room 103</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-[#2c2523] mb-1.5">
                        Damage Category
                      </label>
                      <div className="relative">
                        <Wrench className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-[#6b0f14]"
                        >
                          <option value="">Select Category</option>
                          <option value="Projector">Projector</option>
                          <option value="Chair">Chair</option>
                          <option value="Air Conditioner">
                            Air Conditioner
                          </option>
                          <option value="Lights">Lights</option>
                          <option value="Desk">Desk</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#2c2523] mb-1.5">
                      Description
                    </label>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe the damage..."
                      className="w-full p-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:border-[#6b0f14] resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div>
                      <label className="block font-semibold text-[#2c2523] mb-1.5">
                        Urgency Level
                      </label>
                      <div className="relative">
                        <AlertCircle className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={urgency}
                          onChange={(e) => setUrgency(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-[#6b0f14]"
                        >
                          <option value="">Select Urgency</option>
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-[#2c2523] mb-1.5">
                        Upload Photo{" "}
                        <span className="font-normal text-gray-400">
                          (Optional)
                        </span>
                      </label>
                      <label className="flex items-center gap-2 px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 cursor-pointer truncate">
                        <Upload className="w-4 h-4 text-gray-500 shrink-0" />
                        <span className="truncate text-xs">
                          {photoName || "Choose File"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            { const f = e.target.files?.[0] || null; setPhotoName(f?.name || ""); setPhotoFile(f); }
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveNav("Track Reports")}
                      className="px-4 py-2.5 rounded-lg border border-gray-300 text-xs sm:text-sm font-semibold text-[#2c2523] hover:bg-gray-50 cursor-pointer"
                    >
                      View Submitted Reports
                    </button>
                    <button
                      type="submit"
                      className="bg-[#6b0f14] hover:bg-[#520a0e] text-white font-semibold px-6 py-2.5 rounded-lg inline-flex items-center gap-2 shadow-xs transition cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Online Report</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : activeNav === "Track Reports" || activeNav === "Report History" ? (
            <div className="bg-white rounded-xl border border-[#e6dfd3] shadow-xs overflow-hidden">
              <div className="bg-[#6b0f14] text-white px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold">{activeNav}</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["All", "Pending", "In Progress", "Resolved"] as const).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setStatusFilter(tab)}
                        className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer ${
                          statusFilter === tab
                            ? "bg-white text-[#6b0f14]"
                            : "bg-white/15 text-white hover:bg-white/25"
                        }`}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="p-4 sm:p-5 overflow-x-auto">
                <table className="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#faf6ef] border-b border-[#ece5d8] text-[#4a423d]">
                      <th className="py-2.5 px-3 font-semibold">Code</th>
                      <th className="py-2.5 px-3 font-semibold">Item</th>
                      <th className="py-2.5 px-3 font-semibold">Location</th>
                      <th className="py-2.5 px-3 font-semibold">Urgency</th>
                      <th className="py-2.5 px-3 font-semibold">Status</th>
                      <th className="py-2.5 px-3 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0ebe1]">
                    {filteredReports.map((r) => (
                      <tr key={r.id}>
                        <td className="py-3 px-3 font-medium whitespace-nowrap">
                          {r.code}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">{r.item}</td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          {r.location}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          {r.urgency}
                        </td>
                        <td className="py-3 px-3">
                          {role === "Admin" ? (
                            <select
                              value={r.status}
                              onChange={(e) =>
                                handleStatusChange(
                                  r.id,
                                  e.target.value as DamageReport["status"]
                                )
                              }
                              className="border border-gray-300 rounded px-2 py-1 text-xs bg-white cursor-pointer"
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Resolved">Resolved</option>
                            </select>
                          ) : (
                            <span className="font-medium">{r.status}</span>
                          )}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">{r.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : activeNav === "Notifications" ? (
            <div className="bg-white rounded-xl border border-[#e6dfd3] shadow-xs overflow-hidden">
              <div className="bg-[#6b0f14] text-white px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold">Notifications</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="text-xs bg-white/15 hover:bg-white/25 px-3 py-1 rounded cursor-pointer"
                  >
                    Mark all as read
                  </button>
                  <button
                    type="button"
                    onClick={clearReadNotifications}
                    className="text-xs bg-white/15 hover:bg-white/25 px-3 py-1 rounded cursor-pointer"
                  >
                    Clear read
                  </button>
                </div>
              </div>
              <div className="divide-y divide-[#f0ebe1]">
                {notifications.length === 0 ? (
                  <div className="p-5 text-xs sm:text-sm text-gray-500">
                    Walang natitirang notifications.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() =>
                        setNotifications((prev) =>
                          prev.map((item) =>
                            item.id === n.id ? { ...item, read: true } : item
                          )
                        )
                      }
                      className={`p-4 flex items-center justify-between gap-3 text-sm cursor-pointer ${
                        n.read ? "bg-white" : "bg-[#fbf8f2]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#2c2523] break-words">
                          {n.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{n.time}</p>
                      </div>
                      {!n.read && (
                        <span className="text-[11px] font-semibold bg-[#6b0f14] text-white px-2 py-0.5 rounded-full shrink-0">
                          New
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white p-5 sm:p-6 rounded-xl shadow-xs border border-[#e6dfd3] space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-[#6b0f14]">
                Campus Emergency Contacts - Bulan Campus
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                {[
                  {
                    id: "maint",
                    office: "General Services / Maintenance",
                    detail: "Ext. 104",
                  },
                  {
                    id: "sec",
                    office: "Campus Security",
                    detail: "Ext. 101",
                  },
                  {
                    id: "clinic",
                    office: "Campus Clinic",
                    detail: "Ext. 108",
                  },
                ].map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-xl border border-[#e6dfd3] bg-[#fbf8f2] flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-semibold text-[#2c2523]">{c.office}</p>
                      <p className="text-gray-600 mt-0.5">{c.detail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyContact(c.id, `${c.office} (${c.detail})`)
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#6b0f14] text-white text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      {copiedHotlineId === c.id ? "Copied" : "Copy"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}