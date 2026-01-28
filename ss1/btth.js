let tenSachNhap = prompt("Nhập tên sách:");
let tenTacGiaNhap = prompt("Nhập tên tác giả:");
let namXuatBanNhap = prompt("Nhập năm xuất bản:");
let giaTienNhap = prompt("Nhập giá tiền một cuốn:");
let soLuongNhap = prompt("Nhập số lượng nhập kho:");

let tenSach = tenSachNhap.trim().toUpperCase();
let tenTacGia = tenTacGiaNhap.toUpperCase();

let namXuatBan = Number(namXuatBanNhap);
let giaTien = Number(giaTienNhap);
let soLuong = Number(soLuongNhap);

let tacGiaKhongKhoangTrang = tenTacGia.replace(/\s+/g, " ").trim();
let maTacGia = tacGiaKhongKhoangTrang.substring(0, 3);

let soNgauNhien = Math.floor(Math.random() * 1000) + 1;

let maSach = `${maTacGia}${namXuatBan}-${soNgauNhien}`;

let namHienTai = 2026;
let tuoiSach = namHienTai - namXuatBan;

let tongGiaTri = giaTien * soLuong;

let keSo = Math.floor(Math.random() * 10) + 1;

console.log(`
Mã sách: ${maSach}
Tên sách: ${tenSach}
Tác giả: ${tenTacGia}
Năm xuất bản: ${namXuatBan}
Tuổi sách: ${tuoiSach} năm
Tổng giá trị: ${tongGiaTri} VNĐ
Ngăn kệ gợi ý: Kệ số ${keSo}
`);

