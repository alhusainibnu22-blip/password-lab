import { Link } from 'react-router-dom';

export default function Landing() {
    return (
        <main className="page">
            <section className="hero">
                <h1>Seberapa kuat password Anda?</h1>
                <p>
                    Password yang lemah adalah pintu pertama yang dibobol peretas.
                    Pelajari apa itu password strength dan uji sendiri kekuatannya.
                </p>
                <Link to="/uji-password" className="btn">Uji Password Sekarang</Link>
            </section>

            <section className="cards">
                <article className="card">
                    <h3>Apa itu Password Strength?</h3>
                    <p>Ukuran seberapa sulit password ditebak atau dipecahkan dengan serangan brute force.</p>
                </article>
                <article className="card">
                    <h3>Faktor utama</h3>
                    <p>Panjang, variasi karakter, tidak umum, dan tidak mengandung pola yang mudah ditebak.</p>
                </article>
                <article className="card">
                    <h3>Tips cepat</h3>
                    <p>Gunakan minimal 12 karakter, kombinasikan huruf, angka, dan simbol, dan gunakan password manager.</p>
                </article>
            </section>
        </main>
    );
}