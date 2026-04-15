<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Review extends Model
{
    use HasFactory;

    protected $fillable = [
        'product_id',
        'user_id',
        'rating',
        'title',
        'content',
        'is_verified_purchase',
        'is_approved',
    ];

    protected $casts = [
        'rating' => 'integer',
        'is_verified_purchase' => 'boolean',
        'is_approved' => 'boolean',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function scopeApproved($query)
    {
        return $query->where('is_approved', true);
    }

    public function scopeVerified($query)
    {
        return $query->where('is_verified_purchase', true);
    }

    public function getRatingStarsAttribute()
    {
        return str_repeat('&#9733;', $this->rating) . str_repeat('&#9734;', 5 - $this->rating);
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($review) {
            // Check if user has purchased the product
            $hasPurchased = OrderItem::whereHas('order', function ($query) use ($review) {
                $query->where('user_id', $review->user_id)
                      ->where('status', 'delivered');
            })->where('product_id', $review->product_id)->exists();

            $review->is_verified_purchase = $hasPurchased;
        });
    }
}
