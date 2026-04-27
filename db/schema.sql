CREATE DATABASE IF NOT EXISTS smpn3_kaliakajar;
USE smpn3_kaliakajar;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin') NOT NULL DEFAULT 'admin',
  last_login DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS students_applications (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  nisn VARCHAR(30) NOT NULL,
  gender ENUM('Laki-laki', 'Perempuan') NOT NULL,
  birth_place VARCHAR(120) NOT NULL,
  birth_date DATE NOT NULL,
  parent_name VARCHAR(150) NOT NULL,
  parent_phone VARCHAR(30) NOT NULL,
  address TEXT NOT NULL,
  previous_school VARCHAR(150) NOT NULL,
  status VARCHAR(60) NOT NULL DEFAULT 'Menunggu Verifikasi',
  message TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS news (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  excerpt TEXT NOT NULL,
  content LONGTEXT NOT NULL,
  author VARCHAR(120) NULL,
  image_url VARCHAR(255) NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 0,
  published_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gallery (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  image_url VARCHAR(255) NOT NULL,
  category VARCHAR(100) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(30) NULL,
  subject VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  is_read TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO users (name, email, password_hash, role)
VALUES
  ('Administrator SMPN 3 Kaliakajar', 'admin@smpn3kaliakajar.sch.id', '$2a$10$2rQfY4h4bLxBhx9hHHzm0uKJfFz6PKH6A68sj9WpI6.OY8x2QQM.G', 'admin')
ON DUPLICATE KEY UPDATE email = VALUES(email);

INSERT INTO news (title, slug, excerpt, content, author, is_published, published_at)
VALUES
  (
    'Pembukaan Tahun Ajaran Baru 2026/2027',
    'pembukaan-tahun-ajaran-baru-2026-2027',
    'SMP Negeri 3 Kaliakajar menyambut peserta didik baru dengan program orientasi yang inspiratif.',
    'Kegiatan pembukaan tahun ajaran baru diselenggarakan secara terstruktur dengan menitikberatkan pada pembinaan karakter, pengenalan lingkungan sekolah, serta adaptasi budaya belajar kolaboratif.',
    'Tim Humas',
    1,
    NOW()
  ),
  (
    'Prestasi Olimpiade Sains Tingkat Kabupaten',
    'prestasi-olimpiade-sains-tingkat-kabupaten',
    'Siswa SMP Negeri 3 Kaliakajar meraih penghargaan pada Olimpiade Sains tingkat kabupaten.',
    'Pencapaian ini menunjukkan komitmen sekolah dalam mendorong budaya akademik unggul melalui pembinaan intensif dan pendampingan guru.',
    'Tim Akademik',
    1,
    NOW()
  )
ON DUPLICATE KEY UPDATE title = VALUES(title);
