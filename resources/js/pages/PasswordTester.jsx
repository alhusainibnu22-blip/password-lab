import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { analyzePassword } from '../lib/passwordStrength';
import Lamp from '../components/Lamp';

const LABELS = {
    kosong: 'Ketik password untuk menyalakan lampu.',
    kuat: 'Lampu menyala terang. Password Anda kuat!',
    sedang: 'Lampu berkedip. Hampir kuat, tingkatkan lagi.',
    lemah: 'Lampu redup lalu mati. Password masih lemah.',
};

const RULES = [
    { key: 'length', label: 'Minimal 12 karakter' },
    { key: 'upper', label: 'Huruf besar (A-Z)' },
    { key: 'lower', label: 'Huruf kecil (a-z)' },
    { key: 'digit', label: 'Angka (0-9)' },
    { key: 'symbol', label: 'Simbol (! @ # $ ...)' },
];

export default function PasswordTester() {
    const [password, setPassword] = useState('');
    const [show, setShow] = useState(false);
    const result = useMemo(() => analyzePassword(password), [password]);
    const status = password ? result.level : 'kosong';

    return (
        <div className="tester-page">
            <header className="topbar">
                <Link to="/" className="brand">🔐 Password Lab</Link>
                <Link to="/" className="back">← Kembali</Link>
            </header>

            <main className="tester-grid">
                <section className="stage">
                    <Lamp level={password ? result.level : 'lemah'} />
                    <p className={`status status-${status}`}>{LABELS[status]}</p>
                </section>

                <section className="panel">
                    <span className="badge">Gratis · Tanpa login</span>
                    <h1>Uji Kekuatan Password</h1>
                    <p className="muted">
                        Password diproses langsung di browser dan <strong>tidak pernah dikirim ke server</strong>.
                    </p>

                    <div className="field">
                        <input
                            type={show ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Masukkan password..."
                            autoComplete="off"
                            spellCheck={false}
                        />
                        <button type="button" className="toggle" onClick={() => setShow(!show)}>
                            {show ? 'Sembunyikan' : 'Lihat'}
                        </button>
                    </div>

                    <div className="meter">
                        <div
                            className={`meter-fill meter-${status}`}
                            style={{ width: `${password ? result.score : 0}%` }}
                        />
                    </div>

                    <div className="meta">
                        <span className={`level level-${status}`}>
                            {password ? `${result.level.toUpperCase()} · ${result.score}/100` : 'Belum ada input'}
                        </span>
                        <span className="muted">
                            {password.length} karakter · ~{result.entropy} bit
                        </span>
                    </div>

                    <ul className="rules">
                        {RULES.map((r) => (
                            <li key={r.key} className={result.checks[r.key] ? 'ok' : ''}>
                                <span className="dot" />
                                {r.label}
                            </li>
                        ))}
                    </ul>

                    {password && result.tips.length > 0 && (
                        <div className="tips">
                            <h3>Saran perbaikan</h3>
                            <ul>
                                {result.tips.map((t) => <li key={t}>{t}</li>)}
                            </ul>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}