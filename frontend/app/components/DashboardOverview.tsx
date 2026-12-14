"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FileText,
  Clock,
  Wrench,
  CheckCircle2,
  MapPin,
  AlertCircle,
  Send,
  Bell,
  Upload,
  X,
} from "lucide-react";

export interface DamageReport {
  id: number;
  code: string;
  item: string;
  location: string;
  description: string;
  status: "Pending" | "In Progress" | "Resolved";
  date: string;
  urgency: string;
  photoName?: string;
  photoUrl?: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  time: string;
  read: boolean;
}

interface DashboardOverviewProps {
  role: "Student" | "Admin";
  focusForm?: boolean;
  reports: DamageReport[];
  notifications: NotificationItem[];
  onAddReport: (report: DamageReport, photoFile?: File | null) => void;
  onStatusChange: (
    id: number,
    newStatus: "Pending" | "In Progress" | "Resolved"
  ) => void;
  onOpenNotifications: () => void;
  onOpenReportForm: () => void;
  onOpenReports: () => void;
}

export default function DashboardOverview({
  role,
  focusForm = false,
  reports,
  notifications,
  onAddReport,
  onStatusChange,
  onOpenNotifications,
  onOpenReportForm,
  onOpenReports,
}: DashboardOverviewProps) {
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [urgency, setUrgency] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState("");
  const [selectedReport, setSelectedReport] = useState<DamageReport | null>(
    null
  );
  const [kpiFilter, setKpiFilter] = useState<
    "All" | "Pending" | "In Progress" | "Resolved"
  >("All");

  const formRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusForm) {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [focusForm]);

  const totalCount = 7 + reports.length;
  const pendingCount = 1 + reports.filter((r) => r.status === "Pending").length;
  const inProgressCount =
    3 + reports.filter((r) => r.status === "In Progress").length;
  const resolvedCount =
    1 + reports.filter((r) => r.status === "Resolved").length;

  const displayedReports =
    kpiFilter === "All"
      ? reports
      : reports.filter((r) => r.status === kpiFilter);

  const handleKpiClick = (
    nextFilter: "All" | "Pending" | "In Progress" | "Resolved"
  ) => {
    setKpiFilter((prev) =>
      prev === nextFilter && nextFilter !== "All" ? "All" : nextFilter
    );
    tableRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location || !category || !description || !urgency) {
      setFeedback("Kumpletuhin ang Location, Category, Description, at Urgency.");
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

    onAddReport(newReport, photoFile);
    setPhotoFile(null);
    setLocation("");
    setCategory("");
    setDescription("");
    setUrgency("");
    setPhotoName("");
    setFeedback(`Naidagdag ang report ${newReport.code}.`);
  };

  const renderStatusBadge = (status: DamageReport["status"]) => {
    if (status === "Pending") {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#fff4d6] text-[#9a6700] whitespace-nowrap">
          ✓ Pending
        </span>
      );
    }
    if (status === "In Progress") {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e3f2fd] text-[#1565c0] whitespace-nowrap">
          ✓ In Progress
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e6f4ea] text-[#1e7e34] whitespace-nowrap">
        ✓ Resolved
      </span>
    );
  };

  const latestNotification = notifications[0] ?? {
    id: 0,
    title: "Your report #SR-2026-001 is now In Progress.",
    time: "Oct 21, 2026 • 10:30 AM",
    read: true,
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto space-y-4 sm:space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-6 bg-[#fbf8f2] border border-[#e6dfd3] rounded-xl p-5 sm:p-6 flex flex-col justify-center shadow-xs">
          <div className="border-l-4 border-[#6b0f14] pl-4">
            <p className="text-xs font-bold tracking-wider uppercase text-[#6b0f14]">
              WELCOME TO THE
            </p>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#2c2523] leading-tight mt-1">
              School Facility
              <br />
              Damage Reporting System!
            </h1>
            <p className="text-xs sm:text-sm text-[#5c534e] mt-2">
              Help us keep our school safe and well-maintained.
            </p>
            <button
              type="button"
              onClick={onOpenReportForm}
              className="mt-4 w-fit inline-flex items-center gap-2 rounded-lg bg-[#6b0f14] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#520a0e] cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Report Damage
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#e6dfd3] shadow-xs h-44 sm:h-48 lg:h-auto lg:min-h-[165px] bg-[#e9e2d5]">
          <img
            src="/bulan_campus.jpg"
            alt="SorSU Bulan Campus"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => handleKpiClick("All")}
          className={`bg-[#f8e9e8] border rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 flex items-center gap-3 sm:gap-4 shadow-xs text-left hover:brightness-[0.98] transition cursor-pointer ${
            kpiFilter === "All"
              ? "border-[#6b0f14] ring-1 ring-[#6b0f14]/30"
              : "border-[#ebd4d2]"
          }`}
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#b71c1c] text-white flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-extrabold text-[#2c2523] leading-none">
              {totalCount}
            </div>
            <div className="text-xs text-[#5c534e] mt-1 truncate">
              Total Reports
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleKpiClick("Pending")}
          className={`bg-[#fcf4dc] border rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 flex items-center gap-3 sm:gap-4 shadow-xs text-left hover:brightness-[0.98] transition cursor-pointer ${
            kpiFilter === "Pending"
              ? "border-[#9a6700] ring-1 ring-[#9a6700]/30"
              : "border-[#f2e2b3]"
          }`}
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f4b41a] text-white flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-extrabold text-[#2c2523] leading-none">
              {pendingCount}
            </div>
            <div className="text-xs text-[#5c534e] mt-1 truncate">Pending</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleKpiClick("In Progress")}
          className={`bg-[#e8f2fa] border rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 flex items-center gap-3 sm:gap-4 shadow-xs text-left hover:brightness-[0.98] transition cursor-pointer ${
            kpiFilter === "In Progress"
              ? "border-[#1565c0] ring-1 ring-[#1565c0]/30"
              : "border-[#cde2f5]"
          }`}
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2b7bb9] text-white flex items-center justify-center shrink-0">
            <Wrench className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-extrabold text-[#2c2523] leading-none">
              {inProgressCount}
            </div>
            <div className="text-xs text-[#5c534e] mt-1 truncate">
              In Progress
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleKpiClick("Resolved")}
          className={`bg-[#e9f5ec] border rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 flex items-center gap-3 sm:gap-4 shadow-xs text-left hover:brightness-[0.98] transition cursor-pointer ${
            kpiFilter === "Resolved"
              ? "border-[#1e7e34] ring-1 ring-[#1e7e34]/30"
              : "border-[#cce7d3]"
          }`}
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#389e54] text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-extrabold text-[#2c2523] leading-none">
              {resolvedCount}
            </div>
            <div className="text-xs text-[#5c534e] mt-1 truncate">Resolved</div>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        <div
          ref={formRef}
          className="lg:col-span-5 bg-white rounded-xl border border-[#e6dfd3] shadow-xs overflow-hidden"
        >
          <div className="bg-[#6b0f14] text-white px-4 sm:px-5 py-3 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5 font-semibold">
              <FileText className="w-4 h-4 shrink-0" />
              <span>Report Damage</span>
            </div>
            <button
              type="button"
              onClick={() =>
                formRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-xs text-white/80 hover:text-white cursor-pointer"
            >
              Form
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4 text-sm">
            {feedback && (
              <div className="text-xs font-medium px-3 py-2 rounded-lg bg-[#fbf8f2] border border-[#e6dfd3] text-[#6b0f14]">
                {feedback}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-semibold text-[#2c2523] mb-1.5">
                  Location Selection
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-[#6b0f14]"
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
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-[#6b0f14]"
                  >
                    <option value="">Select Category</option>
                    <option value="Projector">Projector</option>
                    <option value="Chair">Chair</option>
                    <option value="Air Conditioner">Air Conditioner</option>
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
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the damage..."
                className="w-full p-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:border-[#6b0f14] resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end">
              <div>
                <label className="block font-semibold text-[#2c2523] mb-1.5">
                  Urgency Level
                </label>
                <div className="relative">
                  <AlertCircle className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-[#6b0f14]"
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
                  <span className="font-normal text-gray-400">(Optional)</span>
                </label>
                <label className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 cursor-pointer truncate">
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

            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#6b0f14] hover:bg-[#520a0e] text-white font-semibold px-6 py-2.5 rounded-lg inline-flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Online Report</span>
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-4 sm:space-y-5 min-w-0">
          <div
            ref={tableRef}
            className="bg-white rounded-xl border border-[#e6dfd3] shadow-xs overflow-hidden"
          >
            <div className="bg-[#6b0f14] text-white px-4 sm:px-5 py-3 flex items-center justify-between gap-2 text-sm">
              <div className="flex items-center gap-2.5 font-semibold">
                <FileText className="w-4 h-4 shrink-0" />
                <span>
                  Recent Reports
                  {kpiFilter !== "All" ? ` (${kpiFilter})` : ""}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {kpiFilter !== "All" && (
                  <button
                    type="button"
                    onClick={() => setKpiFilter("All")}
                    className="text-xs bg-white/15 hover:bg-white/25 px-2 py-0.5 rounded cursor-pointer"
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenReports}
                  className="text-xs bg-white/15 hover:bg-white/25 px-2 py-1 rounded cursor-pointer"
                >
                  View All
                </button>
                <button
                  type="button"
                  onClick={onOpenNotifications}
                  className="text-xs text-white/85 hover:text-white underline-offset-2 hover:underline cursor-pointer"
                >
                  Notifications
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#faf6ef] border-b border-[#ece5d8] text-[#4a423d]">
                    <th className="py-2.5 px-3 font-semibold">#</th>
                    <th className="py-2.5 px-3 font-semibold">Reports</th>
                    <th className="py-2.5 px-3 font-semibold">Location</th>
                    <th className="py-2.5 px-3 font-semibold">Description</th>
                    <th className="py-2.5 px-3 font-semibold">Status</th>
                    <th className="py-2.5 px-3 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ebe1]">
                  {displayedReports.map((report, index) => (
                    <tr
                      key={report.code + "-" + index}
                      onClick={() => setSelectedReport(report)}
                      className="hover:bg-[#fdfbf7] cursor-pointer"
                    >
                      <td className="py-3 px-3 text-gray-600">{index + 1}</td>
                      <td className="py-3 px-3 font-medium text-[#2c2523] whitespace-nowrap">
                        {report.item}
                      </td>
                      <td className="py-3 px-3 text-gray-600 whitespace-nowrap">
                        {report.location}
                      </td>
                      <td className="py-3 px-3 text-gray-600">
                        {report.description}
                      </td>
                      <td
                        className="py-3 px-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {role === "Admin" ? (
                          <select
                            value={report.status}
                            onChange={(e) =>
                              onStatusChange(
                                report.id,
                                e.target.value as DamageReport["status"]
                              )
                            }
                            aria-label={`Status for ${report.code}`}
                            className="border border-gray-300 rounded px-2 py-1 text-xs bg-white cursor-pointer"
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                          </select>
                        ) : (
                          renderStatusBadge(report.status)
                        )}
                      </td>
                      <td className="py-3 px-3 text-gray-600 whitespace-nowrap">
                        {report.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div
            onClick={onOpenNotifications}
            className="bg-white rounded-xl border border-[#e6dfd3] shadow-xs overflow-hidden hover:border-[#6b0f14]/40 transition cursor-pointer"
          >
            <div className="bg-[#6b0f14] text-white px-4 sm:px-5 py-2.5 flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 font-semibold">
                <Bell className="w-4 h-4 shrink-0" />
                <span>Notifications</span>
              </div>
              <span className="text-xs text-white/80">View all</span>
            </div>

            <div className="p-4 flex items-center gap-3 text-sm">
              <div className="w-7 h-7 rounded-full bg-[#2b7bb9] text-white flex items-center justify-center shrink-0 text-xs font-bold">
                i
              </div>
              <div className="min-w-0">
                <p className="font-medium text-[#2c2523] break-words">
                  {latestNotification.title}
                </p>
                <p className="text-xs text-gray-500">
                  {latestNotification.time}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedReport && (
        <div
          onClick={() => setSelectedReport(null)}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-[#e6dfd3] overflow-hidden text-sm"
          >
            <div className="bg-[#6b0f14] text-white px-5 py-3.5 flex items-center justify-between font-semibold">
              <span>Report Details • {selectedReport.code}</span>
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                aria-label="Close report modal"
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-2.5 text-xs sm:text-sm">
              <p>
                <strong>Item / Category:</strong> {selectedReport.item}
              </p>
              <p>
                <strong>Location:</strong> {selectedReport.location}
              </p>
              <p>
                <strong>Urgency:</strong> {selectedReport.urgency}
              </p>
              <p>
                <strong>Status:</strong> {selectedReport.status}
              </p>
              <p>
                <strong>Date Reported:</strong> {selectedReport.date}
              </p>
              <p>
                <strong>Description:</strong> {selectedReport.description}
              </p>
              {selectedReport.photoName && (
                <p>
                  <strong>Attached Photo:</strong> {selectedReport.photoName}
                </p>
              )}
              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedReport(null)}
                  className="bg-[#6b0f14] text-white px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}