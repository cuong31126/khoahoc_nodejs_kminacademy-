// 1. Nạp module express vào dự án
const express = require('express'); 
// 2. Khởi tạo một đối tượng app (đại diện cho ứng dụng web của bạn)
const app = express(); 
// 3. Khai báo cổng (port) mà server sẽ lắng nghe
const port = 3000;
// 4. Định nghĩa một Route cơ bản (Khi có người gọi GET tới đường dẫn gốc '/')
app.get('/', (req, res) => {
    // req (Request): Chứa thông tin client gửi lên
    // res (Response): Đối tượng dùng để trả kết quả về cho client
    res.send('Hello World! Server Express đầu tiên đã chạy.');
});

app.get('/home' , (req, res) => {
    res.send('day la trang Home')
});
// 5. Khởi động server và lắng nghe kết nối
app.listen(port, () => {
    console.log(`Server đang chạy tại http://localhost:${port}`);
});
