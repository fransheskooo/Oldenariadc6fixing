<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/test-orders', function (Request $request) {
    try {
        $user = auth()->user();
        if (!$user) {
            return response()->json(['message' => 'User not authenticated'], 401);
        }
        
        return response()->json([
            'message' => 'Orders API working',
            'user_id' => $user->id,
            'authenticated' => true
        ]);
    } catch (Exception $e) {
        return response()->json([
            'message' => 'Error: ' . $e->getMessage(),
            'trace' => $e->getTraceAsString()
        ], 500);
    }
});
