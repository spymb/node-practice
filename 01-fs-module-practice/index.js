const fs = require("fs");
// const process = require("process");

// 同步读写
// const data = fs.readFileSync("./demo.mp4");
// fs.writeFileSync("./demo-copy-1.mp4", data);
// console.log(process.memoryUsage());

// 流式读写
// const rs = fs.createReadStream("./demo.mp4");
// const ws = fs.createWriteStream("./demo-copy-2.mp4");
// rs.on("data", (chunk) => {
//   ws.write(chunk);
// });
// rs.on("end", () => {
//   console.log(process.memoryUsage());
// });
// rs.pipe(ws)

// 批量重命名
const fileNames = fs.readdirSync("../01-fs-module-practice");
fileNames.forEach((name) => {
  let newName = name;
  if (name.includes("demo")) {
    newName = name.replace(/demo/, "video");
  }
  fs.renameSync(
    `../01-fs-module-practice/${name}`,
    `../01-fs-module-practice/${newName}`
  );
});
