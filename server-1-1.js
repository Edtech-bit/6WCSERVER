import http from "http";
// import { EventEmitter } from "stream";

const EventEmitter = require('events')
const EventEmitter = new EventEmitter()

var server = http.createServer(function(req,res) {
    if (req.url === '/') {
        res.writeHead(200, {'content-type':'test/html'})
        res.write('<html><body><p>Homepage</p></body></html>')
        res.end();

    }else if (req.url === "page not found"){
        res.writeHead(200, {'content-type':'test/plain'})
        res.write('page not found')
        res.end();
    }
});

eventEmitter.on('HomePageEven'), (res) =>{
    
}
server.listen(5000);
console.log('Server running at http://localhost:5000')