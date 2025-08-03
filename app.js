var http = require('http');
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const os = require('os');
const server = express();
server.use(cors());

server.get("/database", function(req, res){
    version = req.query;
    console.log(version.name);
    console.log(version.hints);
    console.log(version.text);
    madlibName = version.name;
    final = "\"" + madlibName + "\":{\"hints\":\"" + version.hints + "\",\"text\":\"" + version.text + "\"}";

    //write to file
    if(version.name){
        const filePath = '../public_html/assets/madlibs.txt'; //'../public_html/assets/madlibs.txt' 
        //../bgoink/src/assets/madlibs.txt
        const content = "," + os.EOL + final;

        fs.appendFile(filePath, content, (err) => {
            if (err) {
            console.error('Error writing to file:', err);
            } else {
            console.log('Data has been written to the file successfully!');
            }
        });

        res.send(JSON.stringify(version));
    } else {
        res.send("no data");
    }
});

server.listen(''); //'8080' or empty