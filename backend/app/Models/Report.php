<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    protected $fillable = [
        'user_id',
        'code',
        'item',
        'location',
        'description',
        'urgency',
        'status',
        'photo_name',
        'photo_path',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
