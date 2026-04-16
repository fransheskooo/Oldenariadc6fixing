<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // Create categories first
        $categories = [
            ['name' => 'Clear Cases', 'slug' => 'clear-cases', 'description' => 'Minimal transparency', 'is_active' => true],
            ['name' => 'Rugged Cases', 'slug' => 'rugged-cases', 'description' => 'Maximum defense', 'is_active' => true],
            ['name' => 'Designer Cases', 'slug' => 'designer-cases', 'description' => 'Bold patterns', 'is_active' => true],
            ['name' => 'Custom Cases', 'slug' => 'custom-cases', 'description' => 'Made for you', 'is_active' => true],
        ];

        foreach ($categories as $categoryData) {
            $category = Category::create($categoryData);
        }

        // Create products
        $products = [
            [
                'name' => 'Clear Case - Crystal Shield',
                'slug' => 'clear-case-crystal-shield',
                'sku' => 'CC-CS-001',
                'description' => 'Minimal transparency with enhanced clarity',
                'short_description' => 'Ultra-clear protection with slim profile',
                'price' => 699.00,
                'stock_quantity' => 50,
                'category_id' => 1,
                'material' => 'TPU + Polycarbonate',
                'protection_level' => 'Basic protection',
                'warranty_months' => 6,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'name' => 'Rugged Case - Titan Grip',
                'slug' => 'rugged-case-titan-grip',
                'sku' => 'RC-TG-002',
                'description' => 'Maximum defense with reinforced corners and raised bezel protection',
                'short_description' => 'Heavy-duty protection for extreme conditions',
                'price' => 1099.00,
                'stock_quantity' => 30,
                'category_id' => 2,
                'material' => 'Hybrid shell',
                'protection_level' => 'Drop protection',
                'warranty_months' => 12,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'name' => 'Designer Case - Aura Pattern',
                'slug' => 'designer-case-aura-pattern',
                'sku' => 'DC-AP-003',
                'description' => 'Bold patterns with artistic design elements',
                'short_description' => 'Stylish protection with unique visual appeal',
                'price' => 949.00,
                'stock_quantity' => 40,
                'category_id' => 3,
                'material' => 'TPU + Printed design',
                'protection_level' => 'Style protection',
                'warranty_months' => 6,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'name' => 'Custom Case - Print Your Style',
                'slug' => 'custom-case-print-your-style',
                'sku' => 'CC-CU-004',
                'description' => 'Personalized protection with custom printing options',
                'short_description' => 'Create your own unique phone case design',
                'price' => 1249.00,
                'stock_quantity' => 25,
                'category_id' => 4,
                'material' => 'Custom TPU',
                'protection_level' => 'Custom protection',
                'warranty_months' => 3,
                'is_active' => true,
                'is_featured' => false,
            ],
        ];

        foreach ($products as $productData) {
            Product::create($productData);
        }
    }
}
