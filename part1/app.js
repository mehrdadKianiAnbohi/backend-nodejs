const http = require("http");
const path = require("path");
const { readData, writeData } = require("./file-helper.js");

const config = {
  host: "127.0.0.1",
  port: 8000,
  filePath: path.join(__dirname, "db.txt"),
};

//Routes

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (req.method === "GET" && req.url === "/items") {
    const data = readData(config.filePath);
    res.end(JSON.stringify(data));
  } else if (req.method === "POST" && req.url === "/items") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const data = readData(config.filePath);
        const newItem = JSON.parse(body);
        newItem.id = Date.now();
        data.push(newItem);
        writeData(config.filePath, data);
        res.end(JSON.stringify({ message: "Item added", item: newItem }));
      } catch (error) {
        console.log("error", error);
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Invalid Json" }));
      }
    });
  } else if (req.method === "PUT" && req.url.startsWith("/items/")) {
    const id = parseInt(req.url.split("/")[2]);
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const data = readData(config.filePath);
        const updatedItem = JSON.parse(body);
        const index = data.findIndex((i) => i.id === id);
        if (index !== -1) {
          data[index] = { ...data[index], ...updatedItem, id };
          writeData(config.filePath, data);
          res.end(JSON.stringify({ message: "Item added", item: data[index] }));
        } else {
          res.statusCode = 404;
          res.end(JSON.stringify({ error: "Item not found" }));
        }
      } catch (error) {
        console.log("error", error);
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Invalid Json" }));
      }
    });
  } else if (req.method === "DELETE" && req.url.startsWith("/items/")) {
    const id = parseInt(req.url.split("/")[2]);
    const data = readData(config.filePath);
    const index = data.findIndex((i) => i.id === id);
    lo
     if (index !== -1) {
          const deletedItem = data.splice(index,1)
          writeData(config.filePath, data);
          res.end(JSON.stringify({ message: "Item deleted", item: deletedItem[0] }));
        } else {
          res.statusCode = 404;
          res.end(JSON.stringify({ error: "Item not found" }));
        }


  }else{
   res.statusCode = 404;
   res.end(JSON.stringify({error: "Route not found"})) 
  }
  
});

server.listen(config.port, config.host, () => {
  console.log(`Server running at http://${config.host}:${config.port}/`);
});
