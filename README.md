# Data Extraction Program

Pulls structured data out of messy text using regex. Also checks for sketchy input.

## What it does

Extracts 8 types of data:
- Emails
- URLs  
- Phone numbers
- Credit cards
- Times (12h and 24h)
- HTML tags
- Hashtags
- Currency amounts

## Security stuff

- Catches SQL injection, XSS, shell commands
- Masks credit cards and emails in output
- Flags unsafe HTML tags like `<script>`

## How to run

```bash
node extract.js sample_input.txt
```

Or use your own file:
```bash
node extract.js yourfile.txt
```

## Files

- `extract.js` - main script
- `patterns.js` - all the regex
- `security.js` - threat detection, masking
- `validators.js` - checks if data is legit (luhn for cards etc)
- `sample_input.txt` - test data
- `output.json` - results after running

## Output

Prints to console and saves JSON. Sensitive stuff masked as well.

## Author

Joseph B. Rukundo  
ALU - Frontend Web Dev