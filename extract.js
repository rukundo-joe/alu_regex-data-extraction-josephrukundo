/*
 * Data Extractor - pulls structured data from messy text
 * ALU Frontend Dev - Regex Hackathon
 * 
 * run: node extract.js sample_input.txt
 */

const fs = require('fs');
const patterns = require('./patterns');
const { scanForThreats, escapeHtml, mask } = require('./security');
const { checkEmail, checkCard, checkUrl, checkHtmlTag } = require('./validators');

// main extraction function
function extract(text) {
    if (!text || typeof text !== 'string') {
        return { error: 'need a string' };
    }

    // dont let huge inputs slow us down
    if (text.length > 100000) {
        return { error: 'input too big' };
    }

    const security = scanForThreats(text);

    const results = {
        meta: {
            length: text.length,
            timestamp: new Date().toISOString(),
            security
        },
        data: {
            emails: [],
            urls: [],
            phones: [],
            cards: [],
            times: [],
            html: [],
            hashtags: [],
            money: []
        },
        stats: {}
    };

    // emails
    (text.match(patterns.email) || []).forEach(e => {
        const v = checkEmail(e);
        results.data.emails.push({
            value: mask(e, 'email'),
            valid: v.ok
        });
    });

    // urls
    (text.match(patterns.url) || []).forEach(u => {
        const v = checkUrl(u);
        results.data.urls.push({
            value: escapeHtml(u),
            valid: v.ok
        });
    });

    // phones
    (text.match(patterns.phone) || []).forEach(p => {
        results.data.phones.push({
            value: mask(p, 'phone'),
            digits: p.replace(/\D/g, '')
        });
    });

    // credit cards - extra careful with these
    (text.match(patterns.creditCard) || []).forEach(c => {
        const v = checkCard(c);
        results.data.cards.push({
            value: mask(c, 'card'),
            valid: v.ok,
            note: v.why || null
        });
    });

    // times
    (text.match(patterns.time) || []).forEach(t => {
        results.data.times.push({
            value: t.trim(),
            format: /[ap]m/i.test(t) ? '12h' : '24h'
        });
    });

    // html tags
    (text.match(patterns.htmlTag) || []).forEach(h => {
        const v = checkHtmlTag(h);
        results.data.html.push({
            value: escapeHtml(h),
            safe: v.safe
        });
    });

    // hashtags
    (text.match(patterns.hashtag) || []).forEach(h => {
        results.data.hashtags.push({ value: h });
    });

    // currency
    (text.match(patterns.currency) || []).forEach(m => {
        results.data.money.push({
            value: m,
            amount: parseFloat(m.slice(1).replace(/,/g, ''))
        });
    });

    // quick stats
    results.stats = {
        total: Object.values(results.data).reduce((s, a) => s + a.length, 0),
        emails: results.data.emails.length,
        urls: results.data.urls.length,
        phones: results.data.phones.length,
        cards: results.data.cards.length,
        times: results.data.times.length,
        html: results.data.html.length,
        hashtags: results.data.hashtags.length,
        money: results.data.money.length
    };

    return results;
}

// prints results nicely
function print(r) {
    console.log('\n' + '='.repeat(60));
    console.log('  EXTRACTION RESULTS');
    console.log('='.repeat(60));

    if (r.error) {
        console.log(`\nError: ${r.error}\n`);
        return;
    }

    console.log(`\nSecurity: ${r.meta.security.severity}`);
    if (r.meta.security.threats.length) {
        console.log(`Threats: ${r.meta.security.threats.join(', ')}`);
    }

    const sections = [
        ['EMAILS', r.data.emails, 'value'],
        ['URLS', r.data.urls, 'value'],
        ['PHONES', r.data.phones, 'value'],
        ['CARDS', r.data.cards, 'value'],
        ['TIMES', r.data.times, 'value'],
        ['HTML', r.data.html, 'value'],
        ['HASHTAGS', r.data.hashtags, 'value'],
        ['MONEY', r.data.money, 'value']
    ];

    sections.forEach(([name, items, field]) => {
        console.log(`\n${name} (${items.length})`);
        console.log('-'.repeat(40));
        if (!items.length) {
            console.log('  none');
        } else {
            items.slice(0, 15).forEach((item, i) => {
                const status = item.valid === false ? ' [INVALID]' :
                    item.safe === false ? ' [UNSAFE]' : '';
                console.log(`  ${i + 1}. ${item[field]}${status}`);
            });
            if (items.length > 15) console.log(`  ... and ${items.length - 15} more`);
        }
    });

    console.log(`\n${'='.repeat(60)}`);
    console.log(`Total extracted: ${r.stats.total}`);
    console.log('='.repeat(60) + '\n');
}

// main
function main() {
    const file = process.argv[2];
    let text;

    if (file) {
        console.log(`\nReading: ${file}`);
        text = fs.readFileSync(file, 'utf-8');
    } else {
        console.log('\nNo file given, using sample_input.txt');
        text = fs.readFileSync('./sample_input.txt', 'utf-8');
    }

    const results = extract(text);
    print(results);

    fs.writeFileSync('./output.json', JSON.stringify(results, null, 2));
    console.log('Saved to output.json\n');
}

main();
