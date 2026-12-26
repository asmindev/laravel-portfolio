<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\Category;
use App\Models\Certificate;
use App\Models\Comment;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Profile;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Models\Tag;
use App\Models\Technology;
use App\Models\Testimonial;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;

class PortfolioSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Create Tags and Technologies
        $techNames = [
            'Laravel', 'React', 'Inertia.js', 'Typescript', 'Tailwind CSS',
            'PHP', 'Python', 'Odoo', 'Flask', 'Express', 'PostgreSQL', 'MySQL',
            'Web Scraping', 'Baileys', 'Shadcn UI', 'FastAPI', 'Next.js', 
            'HTML5', 'CSS3', 'Flutter', 'Dart', 'MongoDB', 'Docker', 'Linux', 
            'Nginx', 'Phusion Passenger'
        ];

        $technologies = collect($techNames)->map(function ($name) {
            return Technology::firstOrCreate(['name' => $name, 'slug' => str()->slug($name)]);
        });

        $tagNames = ['Fullstack', 'Backend', 'Frontend', 'ERP', 'Mobile', 'Skripsi', 'Freelance', 'Maritim', 'Ritel', 'Manufaktur', 'POS', 'Inventory', 'Accounting'];
        $tags = collect($tagNames)->map(function ($name) {
            return Tag::firstOrCreate(['name' => $name, 'slug' => str()->slug($name)]);
        });

        Schema::disableForeignKeyConstraints();
        Category::truncate();
        $categories = Category::factory()->count(5)->create();
        Schema::enableForeignKeyConstraints();

        // 2. Define main user account
        $user = User::firstOrCreate(
            ['email' => 'asminmin477@gmail.com'],
            [
                'name' => 'Asmin',
                'password' => bcrypt('password'), // Always change in production
                'role' => 'admin',
            ]
        );
            // 3. Create Profile
            Profile::updateOrCreate(
                ['user_id' => $user->id],
                [
                    'full_name' => 'Asmin',
                    'title' => 'Odoo Developer · Fullstack Engineer',
                    'tagline' => 'Membangun sistem bisnis & aplikasi web yang rapi, cepat, dan mudah digunakan.',
                    'bio' => 'Saya Asmin, software engineer di Kendari. Sehari-hari mengembangkan modul Odoo ERP di Technoindo serta membangun aplikasi web dan mobile dengan Laravel, React, dan Flutter.',
                    'location' => 'Kendari, Sulawesi Tenggara, Indonesia',
                    'phone' => '+62 812-4287-3775',
                    'email' => $user->email,
                    'profile_image' => null,
                    'resume_url' => '/resume/preview',
                ]
            );

            // 4. Education
            Education::where('user_id', $user->id)->delete();
            Education::create([
                'user_id' => $user->id,
                'institution' => 'Universitas Halu Oleo',
                'degree' => 'Sarjana Teknik Informatika (S.T)',
                'field_of_study' => 'Teknik Informatika',
                'start_date' => '2021-09-01',
                'end_date' => '2026-01-31',
                'gpa' => 3.67,
                'description' => 'Konsentrasi: Rekayasa Perangkat Lunak · Skripsi: Sistem Distribusi Raja Ikan (Algoritma Genetika + Flutter + Flask + Laravel)',
                'logo' => null,
            ]);

            Education::create([
                'user_id' => $user->id,
                'institution' => 'SMK 2 Baubau',
                'degree' => 'Sekolah Menengah Kejuruan',
                'field_of_study' => 'Teknik Audio Video',
                'start_date' => '2016-06-01',
                'end_date' => '2019-05-01',
                'description' => 'Fokus pada elektronika, rangkaian, dan sistem audio-video.',
                'logo' => null,
            ]);

            // 5. Experience
            Experience::where('user_id', $user->id)->delete();
            Experience::create([
                'user_id' => $user->id,
                'company_name' => 'Technoindo',
                'position' => 'Software Engineer',
                'location' => 'Kendari, Sulawesi Tenggara',
                'employment_type' => 'Purna Waktu',
                'start_date' => '2024-09-01',
                'end_date' => null,
                'is_current' => true,
                'company_url' => 'https://technoindo.com',
                'description' => "Menangani implementasi dan kustomisasi Odoo ERP secara end-to-end untuk 4–6 klien aktif di sektor ritel, maritim, dan distribusi.\n" .
                    "Mengembangkan modul kustom Odoo 17 (POS, Sales, Purchase, Inventory, Accounting) serta 15+ laporan QWeb sesuai kebutuhan operasional.\n" .
                    "Membangun integrasi REST API antara Odoo dan Laravel untuk proses stock opname real-time guna menggantikan rekap manual.",
                'order' => 1,
            ]);

            Experience::create([
                'user_id' => $user->id,
                'company_name' => 'Technoindo',
                'position' => 'Fullstack Web Developer',
                'location' => 'Kendari, Sulawesi Tenggara',
                'employment_type' => 'Kontrak',
                'start_date' => '2025-12-01',
                'end_date' => '2026-01-31',
                'is_current' => false,
                'company_url' => 'https://technoindo.com',
                'description' => "Merancang dan menyelesaikan sistem operasional kapal Phinisi menggunakan Laravel 12 dan React dalam waktu 30 hari hingga tahap produksi.\n" .
                    "Menyederhanakan alur antarmuka agar staf operasional lapangan dapat langsung menggunakan sistem tanpa kurva belajar yang rumit.",
                'order' => 2,
            ]);

            Experience::create([
                'user_id' => $user->id,
                'company_name' => 'Proyek Independen',
                'position' => 'Freelance Web Developer',
                'location' => 'Kendari, Sulawesi Tenggara',
                'employment_type' => 'Freelance',
                'start_date' => '2026-01-01',
                'end_date' => '2026-02-28',
                'is_current' => false,
                'description' => "Membangun sistem Point of Sale (POS) dan manajemen inventaris berbasis Laravel 12 untuk toko bahan bangunan.\n" .
                    "Mendukung pengelolaan ratusan SKU aktif, pencatatan transaksi harian, dan pemantauan stok secara real-time.",
                'order' => 3,
            ]);

            // 6. Skills
            Skill::where('user_id', $user->id)->delete();
            $skillSets = [
                ['name' => 'Odoo 17 & 10', 'category' => 'ERP & Odoo', 'proficiency' => 90],
                ['name' => 'Kustomisasi Modul Odoo', 'category' => 'ERP & Odoo', 'proficiency' => 90],
                ['name' => 'QWeb Reports & XML Views', 'category' => 'ERP & Odoo', 'proficiency' => 85],
                ['name' => 'Python ORM & XML-RPC', 'category' => 'ERP & Odoo', 'proficiency' => 85],
                ['name' => 'Implementasi ERP', 'category' => 'ERP & Odoo', 'proficiency' => 85],
                ['name' => 'Python (Flask / FastAPI)', 'category' => 'Backend Development', 'proficiency' => 80],
                ['name' => 'PHP (Laravel 12)', 'category' => 'Backend Development', 'proficiency' => 85],
                ['name' => 'Node.js & Express', 'category' => 'Backend Development', 'proficiency' => 75],
                ['name' => 'REST API Design', 'category' => 'Backend Development', 'proficiency' => 85],
                ['name' => 'React & Next.js', 'category' => 'Frontend & Mobile', 'proficiency' => 85],
                ['name' => 'Inertia.js & Tailwind CSS', 'category' => 'Frontend & Mobile', 'proficiency' => 85],
                ['name' => 'Flutter & Dart', 'category' => 'Frontend & Mobile', 'proficiency' => 80],
                ['name' => 'JavaScript (ES6+)', 'category' => 'Frontend & Mobile', 'proficiency' => 80],
                ['name' => 'PostgreSQL & MySQL', 'category' => 'Database & Infra', 'proficiency' => 80],
                ['name' => 'MongoDB', 'category' => 'Database & Infra', 'proficiency' => 70],
                ['name' => 'Docker & Linux/Nginx', 'category' => 'Database & Infra', 'proficiency' => 75],
                ['name' => 'Git / GitHub', 'category' => 'Tools & Methods', 'proficiency' => 85],
            ];

            foreach ($skillSets as $skill) {
                Skill::create([
                    'user_id' => $user->id,
                    'name' => $skill['name'],
                    'category' => $skill['category'],
                    'proficiency_level' => $skill['proficiency'],
                ]);
            }

            // 7. Projects
            Project::where('user_id', $user->id)->delete();
            $projects = [
                [
                    'title' => 'Karya Jaya — ERP Ritel & POS',
                    'slug' => 'karya-jaya-retail-pos-' . $user->id,
                    'description' => 'Kustomisasi menyeluruh hampir seluruh root modul dan laporan pada Odoo 10 multi-branch, lengkap dengan modul promo, aplikasi web khusus karyawan untuk stock opname, serta optimasi performa agar sistem lebih responsif.',
                    'detailed_description' => 'Sistem ERP Odoo 10 multi-branch untuk supermarket ritel bahan bangunan berskala besar. Meliputi kustomisasi hampir seluruh root modul (POS, Sales, Purchase, Inventory, Accounting), pembangunan aplikasi web terpisah untuk stock opname karyawan, modul promo, serta optimasi performa aplikasi.',
                    'content' => "### Ringkasan Sistem\n\nKarya Jaya adalah jaringan supermarket ritel bahan bangunan dengan operasional multi-cabang (`multi-branch`). Untuk menyesuaikan sistem dengan kompleksitas transaksi ritel harian, dilakukan kustomisasi mendalam pada hampir seluruh root modul Odoo 10.\n\n### Lingkup Pekerjaan\n- **Kustomisasi Root Modul & Laporan:** Penyesuaian alur pada POS, Sales, Purchase, Inventory, dan Accounting beserta puluhan laporan operasional dan keuangan khusus (QWeb & XLSX).\n- **Aplikasi Stock Opname Karyawan:** Membangun aplikasi web terpisah berbasis React (`kjs-stock-opname`) yang terhubung dengan Odoo agar karyawan gudang dapat melakukan stock opname lebih cepat dan akurat.\n- **Modul Promo & POS:** Pengembangan skema promo, cashback/loyalty, kontrol harga, serta integrasi cetak dot-matrix.\n- **Optimasi Performa:** Perbaikan query dan struktur akses agar aplikasi tetap cepat dan responsif saat menangani volume transaksi dan SKU yang besar.",
                    'technologies' => ['Odoo', 'Python', 'PostgreSQL', 'React', 'Typescript', 'REST API'],
                    'image' => '',
                    'project_url' => '',
                    'github_url' => '',
                ],
                [
                    'title' => 'Tulus Abadi Sukses — ERP Multi-Company',
                    'slug' => 'tulus-abadi-sukses-erp-' . $user->id,
                    'description' => 'Implementasi dan kustomisasi Odoo 10 multi-company untuk distribusi dan ritel skala besar (serupa arsitektur Karya Jaya), mencakup perancangan ulang database indexing guna mempercepat query dan akses laporan.',
                    'detailed_description' => 'Implementasi Odoo 10 multi-company dengan skala kustomisasi root modul dan laporan yang serupa dengan Karya Jaya, disertai optimasi database indexing PostgreSQL untuk menjaga kecepatan akses data lintas perusahaan.',
                    'content' => "### Ringkasan Sistem\n\nTulus Abadi Sukses mengoperasikan ekosistem ritel dan distribusi dalam skema **multi-company** pada Odoo 10, dengan cakupan kustomisasi modul dan laporan yang sejajar dengan Karya Jaya.\n\n### Lingkup Pekerjaan\n- **Arsitektur Multi-Company:** Penyesuaian alur Sales, Purchase, Inventory, POS, dan Accounting agar isolasi dan konsolidasi antar perusahaan berjalan rapi.\n- **Database Indexing & Performa:** Melakukan audit query lambat dan menambahkan/memperbaiki indexing di PostgreSQL pada tabel transaksi besar (stok, faktur, dan laporan keuangan) sehingga waktu muat aplikasi dan laporan meningkat signifikan.",
                    'technologies' => ['Odoo', 'Python', 'PostgreSQL', 'QWeb', 'JavaScript'],
                    'image' => '',
                    'project_url' => '',
                    'github_url' => '',
                ],
                [
                    'title' => 'Colorado Anugrah Bestari — ERP Tambang',
                    'slug' => 'colorado-anugrah-bestari-erp-' . $user->id,
                    'description' => 'ERP Odoo 17 tambang dari hulu ke hilir dengan fokus pada sisi hulu: produksi mining hingga menjadi stok, REST API untuk aplikasi mobile, dashboard operasional mining, modul HSE & P2H lapangan, serta analytic account plan berbasis shared COA.',
                    'detailed_description' => 'Arsitektur ERP tambang nikel multi-site di Odoo 17 yang berfokus pada operasional hulu (produksi mining hingga menjadi stok), REST API mobile, dashboard mining, modul HSE & P2H sesuai SOP lapangan, serta analytic account plan dengan shared COA.',
                    'content' => "### Ringkasan Sistem\n\nERP Odoo 17 untuk PT Colorado Anugrah Bestari yang mencakup alur tambang hulu hingga hilir across multiple sites (Head Office & site tambang) menggunakan **Shared COA** dan **Analytic Account Plan** per site.\n\n### Fokus Pengembangan (Sisi Hulu & Lapangan)\n- **Produksi Mining hingga Stok:** Pencatatan RKH/LKH, ritase, hourmeter, dan pergerakan material dari pit hingga menjadi stok dome siap barging.\n- **Mobile REST API (`mining_operations_api`):** API terstruktur untuk aplikasi mobile operator lapangan, pencatat hourmeter, dan pengisian BBM.\n- **Dashboard Mining (`mining_dashboard`):** Visualisasi KPI operasional produksi, availability armada, dan losstime.\n- **Modul HSE & P2H (`mining_hse`, `fleet_p2h`):** Alur inspeksi harian P2H & APAR, safety patrol, commissioning unit, dan pelaporan insiden sesuai standar operasional tambang.",
                    'technologies' => ['Odoo', 'Python', 'PostgreSQL', 'REST API', 'Docker'],
                    'image' => '',
                    'project_url' => '',
                    'github_url' => '',
                ],
                [
                    'title' => 'SIMRS Pelita Ibu',
                    'slug' => 'simrs-pelita-ibu-' . $user->id,
                    'description' => 'Platform SIMRS berbasis Laravel, Inertia, dan React yang mencakup pendaftaran & antrean pasien, rawat inap & manajemen bed, rekam medis elektronik (EMR), farmasi & stok obat, penagihan & penjamin, serta audit akses & break-glass RBAC.',
                    'detailed_description' => 'Sistem Informasi Manajemen Rumah Sakit (SIMRS) lengkap berbasis Laravel, Inertia.js, dan React untuk RS Pelita Ibu—mengintegrasikan alur pelayanan klinis, rekam medis elektronik, farmasi, penagihan, dan keamanan akses data pasien.',
                    'content' => "### Ringkasan Sistem\n\nSIMRS Pelita Ibu adalah sistem informasi rumah sakit terpadu yang dibangun dengan **Laravel, Inertia.js, dan React (TypeScript)** untuk mendigitalisasi seluruh alur layanan pasien dan administrasi klinis.\n\n### Fitur Utama\n- **Pendaftaran, Antrean & Rawat Inap:** Registrasi pasien, manajemen kunjungan (encounter), antrean poli, jadwal dokter, admisi rawat inap, serta pemantauan ketersediaan bed dan unit.\n- **Rekam Medis Elektronik (EMR):** Pencatatan asesmen klinis, diagnosis, tindakan/prosedur, order penunjang diagnostik, catatan sensitif, hingga laporan klinis terstruktur.\n- **Farmasi & Inventaris:** Peresepan elektronik, manajemen stok farmasi, lokasi penyimpanan, dan kategori produk/obat.\n- **Penagihan & Penjamin:** Manajemen tarif layanan, penjamin/asuransi (guarantor), penerbitan invoice, dan pencatatan pembayaran.\n- **Keamanan & Audit Klinis:** Role-Based Access Control (RBAC), mekanisme akses darurat *Break-Glass*, serta log aktivitas dan audit akses data pasien.",
                    'technologies' => ['Laravel', 'React', 'Inertia.js', 'Typescript', 'Tailwind CSS', 'PostgreSQL'],
                    'image' => '',
                    'project_url' => '',
                    'github_url' => '',
                ],
                [
                    'title' => 'Fadhil Indokreatif — ERP Manufaktur',
                    'slug' => 'fadhil-indokreatif-erp-' . $user->id,
                    'description' => 'Sistem Odoo 17 multi-company untuk bisnis percetakan dan konstruksi (papan reklame, dll.), berfokus pada kustomisasi Sales Order (SO) dan Manufacturing (MRP) agar alur pemesanan mengikuti operasional lapangan dan pelacakan stok tetap presisi.',
                    'detailed_description' => 'Implementasi Odoo 17 multi-company untuk unit bisnis percetakan dan konstruksi (papan reklame, dll.) dengan fokus pada sinkronisasi alur Sales Order, Manufacturing (MRP), dan pelacakan stok material.',
                    'content' => "### Ringkasan Sistem\n\nFadhil Indokreatif bergerak di bidang percetakan dan konstruksi (seperti pembuatan papan reklame) dengan struktur **multi-company** pada Odoo 17.\n\n### Lingkup Pekerjaan\n- **Kustomisasi Sales Order (SO) & Manufacturing (MRP):** Menyesuaikan alur pemesanan agar mengikuti proses kerja aktual di lapangan (spesifikasi dimensi/area, BoM dinamis, hingga perintah produksi konstruksi).\n- **Pelacakan Stok Terjaga:** Memastikan setiap pemakaian bahan baku pada proses produksi dan konstruksi tetap tercatat rapi sehingga stok gudang mudah dilacak dan diaudit.",
                    'technologies' => ['Odoo', 'Python', 'PostgreSQL', 'QWeb'],
                    'image' => '',
                    'project_url' => '',
                    'github_url' => '',
                ],
                [
                    'title' => 'Safinah — ERP Expense & Invoice',
                    'slug' => 'safinah-enterprise-erp-' . $user->id,
                    'description' => 'Kustomisasi Odoo 12 yang berfokus pada alur reimburse karyawan melalui modul Expense yang terhubung langsung ke Invoice, menyesuaikan flow persetujuan dan pencatatan agar selaras dengan SOP operasional kantor di lapangan.',
                    'detailed_description' => 'Kustomisasi alur Expense dan Invoice di Odoo 12 untuk menjembatani proses reimburse karyawan lapangan dengan pembukuan dan penagihan perusahaan sesuai SOP operasional.',
                    'content' => "### Ringkasan Sistem\n\nPada proyek Safinah (Odoo 12), fokus utama pengembangan adalah menyelaraskan alur administrasi keuangan dengan kebutuhan operasional kantor dan tim lapangan.\n\n### Lingkup Pekerjaan\n- **Reimburse Karyawan (Expense):** Kustomisasi modul Expense (`employee_reimburse`, `custom_expense`, `expense_access_groups`) untuk pengajuan, verifikasi berjenjang, dan pembatalan/revisi klaim.\n- **Integrasi Expense ke Invoice:** Menghubungkan data pengeluaran/reimburse langsung dengan modul Invoice (`custom_invoice`, `mass_payment_expense`) sehingga pencatatan tagihan dan pembayaran tetap konsisten dengan SOP lapangan.",
                    'technologies' => ['Odoo', 'Python', 'PostgreSQL', 'QWeb'],
                    'image' => '',
                    'project_url' => '',
                    'github_url' => '',
                ],
                [
                    'title' => 'Laravel Repository Kampus',
                    'slug' => 'laravel-campus-repository-' . $user->id,
                    'description' => 'Aplikasi repositori akademik kampus berbasis Laravel, Inertia, dan React dengan alur tiga peran (Mahasiswa, Dosen, Admin), mencakup unggah karya per bab, antrean review dosen, pencarian publik, dan streaming preview dokumen.',
                    'detailed_description' => 'Sistem repositori institusi kampus berbasis Laravel, Inertia.js, dan React untuk mengelola pengajuan, peninjauan, dan publikasi karya ilmiah mahasiswa secara terstruktur.',
                    'content' => "### Ringkasan Sistem\n\nAplikasi repositori kampus yang dibangun dengan **Laravel, Inertia.js, React, dan Fortify** untuk memfasilitasi pengarsipan dan publikasi karya ilmiah akademik.\n\n### Fitur Utama\n- **Portal Publik & Pencarian:** Pencarian karya ilmiah, halaman detail karya, preview dokumen per bab secara *streaming*, serta kontrol unduhan.\n- **Alur Mahasiswa & Dosen:** Mahasiswa dapat mengunggah dan mengirim karya per bab untuk ditinjau; dosen memiliki antrean review untuk menyetujui atau mengembalikan revisi.\n- **Panel Admin:** Pengelolaan data fakultas, program studi/jurusan, kategori karya, pengguna, dan laporan repositori.",
                    'technologies' => ['Laravel', 'React', 'Inertia.js', 'Typescript', 'Tailwind CSS'],
                    'image' => '',
                    'project_url' => '',
                    'github_url' => '',
                ],
                [
                    'title' => 'Nawacena & Primaraya — Odoo ERP',
                    'slug' => 'nawacena-primaraya-maintenance-' . $user->id,
                    'description' => 'Pemeliharaan berkala dan perbaikan bug pada beberapa modul operasional dan pelaporan Odoo 12 untuk menjaga stabilitas sistem logistik dan transaksi harian.',
                    'detailed_description' => 'Layanan maintenance dan perbaikan pada modul operasional, hak akses, dan laporan di instance Odoo 12 Nawacena & Primaraya.',
                    'content' => "### Ringkasan Pekerjaan\n\nMenangani **maintenance** berkala pada beberapa modul Odoo 12 milik Nawacena dan Primaraya, mencakup perbaikan bug, penyesuaian hak akses menu/grup, serta pemeliharaan laporan agar operasional harian tetap berjalan lancar.",
                    'technologies' => ['Odoo', 'Python', 'PostgreSQL'],
                    'image' => '',
                    'project_url' => '',
                    'github_url' => '',
                ],
            ];

            foreach ($projects as $index => $projData) {
                $project = Project::create([
                    'user_id' => $user->id,
                    'title' => $projData['title'],
                    'slug' => $projData['slug'],
                    'description' => $projData['description'],
                    'detailed_description' => $projData['detailed_description'] ?? null,
                    'content' => $projData['content'],
                    'thumbnail' => $projData['image'] ?: null,
                    'project_url' => $projData['project_url'] ?? '',
                    'github_url' => $projData['github_url'] ?? '',
                    'order' => $index + 1,
                    'is_featured' => true,
                    'published_at' => Carbon::now(),
                ]);

                // Attach technologies
                $techIds = Technology::whereIn('name', $projData['technologies'])->pluck('id');
                $project->technologies()->attach($techIds);

                // Attach tags
                if (isset($projData['tags'])) {
                    $tagIds = Tag::whereIn('name', $projData['tags'])->pluck('id');
                    $project->tags()->attach($tagIds);
                }

                // Create dummy images
                ProjectImage::factory()->count(2)->create(['project_id' => $project->id]);
            }

            // 8. Social Links
            SocialLink::where('user_id', $user->id)->delete();
            $links = [
                ['platform' => 'GitHub', 'url' => 'https://github.com/asmindev', 'icon' => 'github'],
                ['platform' => 'LinkedIn', 'url' => 'https://linkedin.com/in/asmindev', 'icon' => 'linkedin'],
                ['platform' => 'Instagram', 'url' => 'https://instagram.com/iniasmin_', 'icon' => 'instagram'],
            ];

            foreach ($links as $link) {
                SocialLink::create([
                    'user_id' => $user->id,
                    'platform' => $link['platform'],
                    'url' => $link['url'],
                    'icon' => $link['icon'],
                ]);
            }

            // 9. Clear placeholder/dummy blog posts, testimonials, and target certificates
            BlogPost::where('user_id', $user->id)->delete();
            Testimonial::where('user_id', $user->id)->delete();
            Certificate::where('user_id', $user->id)->delete();
    }
}
