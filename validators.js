// validators - checks if extracted data is actually legit

// email checks
function checkEmail(email) {
    if (email.length > 254) return { ok: false, why: 'too long' };
    if (email.includes('..')) return { ok: false, why: 'double dots' };
    return { ok: true };
}

// luhn algorithm for credit cards - had to google this one
function checkCard(num) {
    const digits = num.replace(/\D/g, '');

    if (digits.length < 13 || digits.length > 19) {
        return { ok: false, why: 'wrong length' };
    }

    // test cards check
    if (/^0+$/.test(digits) || /^1234/.test(digits)) {
        return { ok: false, why: 'looks like test card' };
    }

    // actual luhn check
    let sum = 0;
    let double = false;

    for (let i = digits.length - 1; i >= 0; i--) {
        let d = parseInt(digits[i]);
        if (double) {
            d *= 2;
            if (d > 9) d -= 9;
        }
        sum += d;
        double = !double;
    }

    if (sum % 10 !== 0) {
        return { ok: false, why: 'failed checksum' };
    }

    return { ok: true };
}

// url validation
function checkUrl(url) {
    if (!/^https?:\/\//i.test(url)) {
        return { ok: false, why: 'bad protocol' };
    }
    // block internal addresses - ssrf prevention
    if (/localhost|127\.0\.0\.1|192\.168\.|10\.\d/i.test(url)) {
        return { ok: false, why: 'internal url' };
    }
    return { ok: true };
}

// html tag safety check
function checkHtmlTag(tag) {
    const dangerous = /^<\/?(script|iframe|object|embed|form|input|button)/i;
    const events = /\bon\w+\s*=/i;

    if (dangerous.test(tag) || events.test(tag)) {
        return { safe: false };
    }
    return { safe: true };
}

module.exports = { checkEmail, checkCard, checkUrl, checkHtmlTag };
