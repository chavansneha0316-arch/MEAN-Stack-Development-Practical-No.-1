
let http = require('http');
let uc = require('upper-case');

http.createServer(function (req, res) {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(uc.upperCase("Hello World!"));
}).listen(8080, function () {
    console.log('Server running at http://localhost:8080');
});
