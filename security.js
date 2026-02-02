// security stuff - catches injection attempts and other sketchy input

const badPatterns = {
    sql: /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER|CREATE|TRUNCATE)\b.*\b(FROM|INTO|TABLE|WHERE)\b)|(-{2})|(\b(OR|AND)\b\s+\d+\s*=\s*\d+)/gi,
    xss: /<script[\s\S]*?>[\s\S]*?<\/script>|javascript:|on\w+\s*=|<iframe|<object|<embed/gi,
    shell: /[;&|`$]|\$\(|`.*`|\|\||&&|>\s*\/|<\s*\//g,
    pathTraversal: /\.\.\/|\.\.\\|%2e%2e%2f|%2e%2e\//gi,
    nullByte: /\x00|%00/g
};

// scans text for anything suspicious
function scanForThreats(text) {
    const found = [];

    for (const [name, pattern] of Object.entries(badPatterns)) {
        if (pattern.test(text)) {
            found.push(name);
        }
        pattern.lastIndex = 0;
    }

    return {
        hasThreats: found.length > 0,
        threats: found,
        severity: found.length > 2 ? 'HIGH' : found.length > 0 ? 'MEDIUM' : 'SAFE'
    };
}

// escapes html chars so they don't render
function escapeHtml(str) {
    return str
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;');
}

// hides sensitive data - only shows partial info
function mask(data, type) {
    if (type === 'email') {
        const [local, domain] = data.split('@');
        return `${local.slice(0, 2)}***@${domain}`;
    }
    if (type === 'card') {
        return `****-****-****-${data.replace(/\D/g, '').slice(-4)}`;
    }
    if (type === 'phone') {
        return `(***) ***-${data.replace(/\D/g, '').slice(-4)}`;
    }
    return data;
}

module.exports = { scanForThreats, escapeHtml, mask };
