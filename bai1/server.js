import {total} from "./match.js" ; 

console.log(total(5,10)) ; 


// // 1. Gọi module 'http' có sẵn của Node.js để làm việc với web
// const http = require('http');

// // 2. Tạo một máy chủ (Server)
// const server = http.createServer((req, res) => {
//     // Định dạng dữ liệu trả về là văn bản thuần túy (text/plain)
//     res.writeHead(200, {'Content-Type': 'text/plain'});
//     // Gửi phản hồi kèm dòng chữ Hello World cho người dùng
//     res.end('Hello World! Chào mừng bạn đến với Node.js!'); 
// });

// // 3. Yêu cầu Server lắng nghe ở cổng (port) 3000
// server.listen(3000, () => {
//     console.log('🚀 Server đang chạy tại địa chỉ: http://localhost:3000/');
// });
