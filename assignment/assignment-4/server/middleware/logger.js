// our own middleware: prints one line for every request
// example:  GET /api/products -> 200 (12 ms)

function logger(req, res, next) {
    const start = Date.now();

    // 'finish' fires when the response has been sent, so the status code is known
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start} ms)`);
    });

    next();
}

module.exports = logger;
