# http-ping

Tiny zero-dependency CLI to check if an HTTP(S) URL is up. Prints the status code, target URL, and response time in milliseconds.

## Usage

```sh
node index.js https://example.com
```

Example output:

```text
200 https://example.com (142ms)
```

On connection failure it prints an error and exits with code 1.

## Requirements

Node.js 14+. No `npm install` needed.

## License

MIT
