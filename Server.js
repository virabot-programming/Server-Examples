// VBP Workspace Server
// Port: 6700

const http = require("http");

const PORT = 6700;

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>VBP Workspace</title>
        <style>
            body{
                background:#121212;
                color:#00ff88;
                font-family:Consolas;
                text-align:center;
                padding-top:100px;
            }

            .card{
                width:500px;
                margin:auto;
                background:#1e1e1e;
                border-radius:20px;
                padding:20px;
                box-shadow:0 0 30px #00ff88;
            }

            h1{
                color:#00ff88;
            }

            button{
                border:none;
                border-radius:12px;
                padding:10px 20px;
                background:#00ff88;
                cursor:pointer;
                font-weight:bold;
            }
        </style>
    </head>
    <body>

        <div class="card">

            <h1>🚀 VBP Workspace</h1>

            <p>
            ViraBot Programming Development Server
            </p>

            <button onclick="alert('VBP Workspace Active!')">
                Launch VBP
            </button>

        </div>

    </body>
    </html>
    `);

});

server.listen(PORT, () => {

    console.log("");
    console.log("=================================");
    console.log(" VBP ServerX started");
    console.log("http://localhost:6700");
    console.log("=================================");
});