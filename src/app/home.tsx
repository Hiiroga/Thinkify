import React from "react";

export default function Home() {
	return (
		<main style={{ padding: '2rem', background: '#fafafa', minHeight: '70vh' }}>
			<div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
				<div style={{ flex: 2, background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #eee', padding: '1.5rem' }}>
					<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<input type="text" placeholder="Masukkan Kode Game" style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #ccc', width: 220, marginRight: 12 }} />
						<button style={{ background: '#4a90e2', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 24px', fontWeight: 'bold' }}>GABUNG</button>
					</div>
				</div>
				<div style={{ flex: 1, background: '#6cb2f7', borderRadius: 12, boxShadow: '0 2px 8px #eee', padding: '1.5rem', color: '#222', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', position: 'relative' }}>
					<span style={{ fontSize: 16 }}>Halo,</span>
					<span style={{ fontWeight: 'bold', fontSize: 24 }}>John Doe</span>
					<div style={{ position: 'absolute', top: 16, right: 16, width: 40, height: 40, borderRadius: '50%', background: '#5c4d7d' }}></div>
					<span style={{ position: 'absolute', top: 16, right: 60, fontSize: 18, color: '#444' }}>✎</span>
				</div>
			</div>
			<section style={{ marginBottom: '2rem' }}>
				<h3 style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 8, borderBottom: '2px solid #222', display: 'inline-block' }}>Aktivitas Terbaru</h3>
				<div style={{ display: 'flex', gap: '1rem', marginTop: 8 }}>
					{[1,2,3,4].map((i) => (
						<div key={i} style={{ background: i % 2 === 0 ? '#bdbdbd' : '#225c97', borderRadius: 12, width: 120, height: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px #eee' }}>
							<div style={{ width: 48, height: 48, borderRadius: '50%', background: '#6c4d7d', marginBottom: 8 }}></div>
							<span style={{ background: '#fff', borderRadius: 8, padding: '4px 8px', fontSize: 14, marginTop: 8 }}>Penalaran Umum</span>
						</div>
					))}
				</div>
			</section>
			<section>
				<h3 style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 8 }}>Rekomendasi Kuis</h3>
				<div style={{ display: 'flex', gap: '1rem', marginTop: 8 }}>
					{[1,2,3,4].map((i) => (
						<div key={i} style={{ background: i % 2 === 0 ? '#bdbdbd' : '#225c97', borderRadius: 12, width: 120, height: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px #eee' }}>
							<div style={{ width: 48, height: 48, borderRadius: '50%', background: '#6c4d7d', marginBottom: 8 }}></div>
							<span style={{ background: '#fff', borderRadius: 8, padding: '4px 8px', fontSize: 14, marginTop: 8 }}>Penalaran Umum</span>
						</div>
					))}
				</div>
			</section>
		</main>
	);
}
