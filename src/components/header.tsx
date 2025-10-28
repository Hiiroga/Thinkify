"use client";
import React, { useState } from "react";

export default function Header() {
	// Simulate active page (Beranda or Aktivitas)
	const [active, setActive] = useState("beranda");
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<header style={{ background: '#fff', borderBottom: '1px solid #e5e5e5', padding: '0.5rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
			{/* Thinkify logo and text group */}
			<a href="/#" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', marginRight: 24 }}>
				<img src="/ui/thinkify-logo.png" alt="Thinkify Logo" style={{ height: 32, marginRight: 8 }} />
				<span style={{ fontWeight: 'bold', fontSize: 22, color: '#2a5ca7' }}>Thinkify</span>
			</a>

			{/* Search bar and navigation */}
			<div style={{ flex: 1, display: 'flex', alignItems: 'center', marginLeft: 32 }}>
				<div style={{ position: 'relative', width: 260, marginRight: 16 }}>
					<input
						type="text"
						placeholder="Temukan quiz"
						style={{
							width: '100%',
							padding: '10px 40px 10px 18px',
							borderRadius: 32,
							border: '1px solid #ccc',
							outline: 'none',
							fontSize: 16,
							background: '#fff',
							boxSizing: 'border-box',
							fontFamily: 'Roboto Slab, serif',
							height: 44,
						}}
					/>
					<img src="/ui/search.png" alt="Search" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', height: 22, pointerEvents: 'none', opacity: 0.7 }} />
				</div>
				<nav style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
					{/* Home group */}
					<a
						href="#"
						onClick={() => setActive("beranda")}
						style={{
							display: 'flex',
							alignItems: 'center',
							color: active === "beranda" ? '#2a5ca7' : '#aaa',
							fontWeight: active === "beranda" ? 'bold' : 'normal',
							marginRight: 24,
							textDecoration: 'none',
							borderBottom: active === "beranda" ? '2px solid #2a5ca7' : 'none',
							paddingBottom: 2,
							gap: 6,
						}}
					>
						<img src="/ui/Home.png" alt="Home" style={{ height: 22, marginRight: 4, filter: active === "beranda" ? '' : 'grayscale(1) brightness(1.5)' }} />
						Beranda
					</a>
					{/* Aktivitas group */}
					<a
						href="#"
						onClick={() => setActive("aktivitas")}
						style={{
							display: 'flex',
							alignItems: 'center',
							color: active === "aktivitas" ? '#2a5ca7' : '#aaa',
							fontWeight: active === "aktivitas" ? 'bold' : 'normal',
							marginRight: 24,
							textDecoration: 'none',
							borderBottom: active === "aktivitas" ? '2px solid #2a5ca7' : 'none',
							paddingBottom: 2,
							gap: 6,
						}}
					>
						<img src="/ui/aktivitas.png" alt="Aktivitas" style={{ height: 22, marginRight: 4, filter: active === "aktivitas" ? '' : 'grayscale(1) brightness(1.5)' }} />
						Aktivitas
					</a>
				</nav>
			</div>

			{/* Buat Kuis and Profile group */}
			<div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
				<button
					style={{
						background: '#fff',
						border: '1px solid #aaa',
						borderRadius: 32,
						padding: '0 18px',
						fontWeight: 'bold',
						height: 44,
						display: 'flex',
						alignItems: 'center',
						gap: 8,
						fontSize: 16,
					}}
				>
					<img src="/ui/tambah.png" alt="Tambah" style={{ height: 22, marginRight: 4 }} />
					Buat Kuis
				</button>
				<button
					onClick={() => setMenuOpen((open) => !open)}
					style={{
						background: '#fff',
						border: 'none',
						borderRadius: 32,
						padding: '0 10px',
						height: 44,
						display: 'flex',
						alignItems: 'center',
						cursor: 'pointer',
					}}
					aria-label="Menu"
				>
					<img src="/ui/hamburger.png" alt="Menu" style={{ height: 28 }} />
				</button>
			</div>
			{/* Example menu dropdown */}
			{menuOpen && (
				<div style={{ position: 'absolute', top: 60, right: 32, background: '#fff', border: '1px solid #eee', borderRadius: 12, boxShadow: '0 2px 8px #eee', padding: '1rem', zIndex: 100 }}>
					<div style={{ marginBottom: 8, fontWeight: 'bold' }}>Menu</div>
					<a href="#" style={{ display: 'block', color: '#2a5ca7', textDecoration: 'none', marginBottom: 6 }}>Profil</a>
					<a href="#" style={{ display: 'block', color: '#2a5ca7', textDecoration: 'none', marginBottom: 6 }}>Pengaturan</a>
					<a href="#" style={{ display: 'block', color: '#2a5ca7', textDecoration: 'none' }}>Keluar</a>
				</div>
			)}
		</header>
	);
}
