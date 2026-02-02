// regex patterns for matching stuff
// each one handles a different data type

module.exports = {
    // emails - the usual format, handles dots and plus signs
    email: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,

    // urls - http/https, optional www, paths and query strings
    url: /https?:\/\/(?:www\.)?[a-zA-Z0-9][-a-zA-Z0-9]*(?:\.[a-zA-Z0-9][-a-zA-Z0-9]*)+(?::\d+)?(?:\/[^\s<>"{}|\\^`\[\]]*)?/g,

    // phone numbers - handles (123) 456-7890 and 123-456-7890 etc
    phone: /(?:\+\d{1,3}[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}/g,

    // credit cards - 16 digits with spaces or dashes
    creditCard: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,

    // time - 12hr and 24hr formats
    time: /\b(?:(?:[01]?\d|2[0-3]):[0-5]\d(?::[0-5]\d)?(?:\s?[AaPp]\.?[Mm]\.?)?|(?:1[0-2]|0?[1-9]):[0-5]\d(?::[0-5]\d)?\s?[AaPp]\.?[Mm]\.?)\b/g,

    // html tags - opening, closing, self-closing
    htmlTag: /<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s+[^>]*)?\/?>/g,

    // hashtags - starts with # then letters/numbers
    hashtag: /#[a-zA-Z][a-zA-Z0-9_]*/g,

    // currency - $, €, £, ¥ with commas and decimals
    currency: /[$€£¥]\d{1,3}(?:,\d{3})*(?:\.\d{2})?/g
};
