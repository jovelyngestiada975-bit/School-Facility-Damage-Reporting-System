<?php

namespace App\Http\Controllers;

use App\Models\Report;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    private function formatReport(Report $r): array
    {
        return [
            'id' => $r->id,
            'code' => $r->code,
            'item' => $r->item,
            'location' => $r->location,
            'description' => $r->description,
            'status' => $r->status,
            'date' => $r->created_at?->format('M d, Y') ?? now()->format('M d, Y'),
            'urgency' => $r->urgency,
            'photoName' => $r->photo_name,
            'photoUrl' => $r->photo_path ? asset('storage/' . $r->photo_path) : null,
        ];
    }

    public function index()
    {
        $reports = Report::latest()->get()->map(fn ($r) => $this->formatReport($r));
        return response()->json(['reports' => $reports]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'item' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'description' => 'required|string',
            'urgency' => 'required|string|max:50',
            'photo' => 'nullable|image|max:5120',
        ]);

        $photoName = null;
        $photoPath = null;

        if ($request->hasFile('photo')) {
            $file = $request->file('photo');
            $photoName = $file->getClientOriginalName();
            $photoPath = $file->store('reports', 'public');
        }

        $nextNum = str_pad((string) ((Report::max('id') ?? 0) + 1), 3, '0', STR_PAD_LEFT);

        $report = Report::create([
            'user_id' => $request->user()?->id,
            'code' => 'SR-2026-' . $nextNum,
            'item' => $validated['item'],
            'location' => $validated['location'],
            'description' => $validated['description'],
            'urgency' => $validated['urgency'],
            'status' => 'Pending',
            'photo_name' => $photoName,
            'photo_path' => $photoPath,
        ]);

        return response()->json([
            'message' => 'Report submitted',
            'report' => $this->formatReport($report),
        ], 201);
    }

    public function updateStatus(Request $request, Report $report)
    {
        $validated = $request->validate([
            'status' => 'required|in:Pending,In Progress,Resolved',
        ]);

        $report->update(['status' => $validated['status']]);

        return response()->json([
            'message' => 'Status updated',
            'report' => $this->formatReport($report),
        ]);
    }
}
