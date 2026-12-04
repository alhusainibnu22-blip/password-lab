const COMMON = [
    'password', '123456', '12345678', 'qwerty', 'admin', 'letmein',
    'iloveyou', '111111', 'abc123', 'password1', 'welcome', 'monkey',
];

const SEQUENCES = [
    'abcdefghijklmnopqrstuvwxyz',
    '0123456789',
    'qwertyuiopasdfghjklzxcvbnm',
];

function hasSequence(pw) {
    const lower = pw.toLowerCase();
    for (const seq of SEQUENCES) {
        for (let i = 0; i <= seq.length - 4; i++) {
            const chunk = seq.slice(i, i + 4);
            if (lower.includes(chunk) || lower.includes([...chunk].reverse().join(''))) {
                return true;
            }
        }
    }
    return false;
}

export function analyzePassword(pw) {
    const checks = {
        length: pw.length >= 12,
        upper: /[A-Z]/.test(pw),
        lower: /[a-z]/.test(pw),
        digit: /\d/.test(pw),
        symbol: /[^A-Za-z0-9]/.test(pw),
    };

    const isCommon = COMMON.some((c) => pw.toLowerCase().includes(c));
    const hasRepeat = /(.)\1{2,}/.test(pw);
    const hasSeq = hasSequence(pw);

    // Perkiraan entropi: panjang × log2(ukuran karakter yang dipakai)
    let pool = 0;
    if (checks.lower) pool += 26;
    if (checks.upper) pool += 26;
    if (checks.digit) pool += 10;
    if (checks.symbol) pool += 32;
    const entropy = pw.length && pool ? pw.length * Math.log2(pool) : 0;

    let score = Math.min(100, Math.round((entropy / 80) * 100));
    if (isCommon) score = Math.min(score, 15);
    if (hasRepeat) score -= 10;
    if (hasSeq) score -= 10;
    score = Math.max(0, Math.min(100, score));

    let level = 'lemah';
    if (score >= 70) level = 'kuat';
    else if (score >= 40) level = 'sedang';

    const tips = [];
    if (!checks.length) tips.push('Gunakan minimal 12 karakter.');
    if (!checks.upper) tips.push('Tambahkan huruf besar.');
    if (!checks.lower) tips.push('Tambahkan huruf kecil.');
    if (!checks.digit) tips.push('Tambahkan angka.');
    if (!checks.symbol) tips.push('Tambahkan simbol, misalnya ! @ # $.');
    if (isCommon) tips.push('Password ini terlalu umum dan mudah ditebak.');
    if (hasRepeat) tips.push('Hindari karakter yang berulang, misalnya "aaa".');
    if (hasSeq) tips.push('Hindari urutan mudah, misalnya "abcd" atau "1234".');

    return { score, level, checks, tips, entropy: Math.round(entropy) };
}