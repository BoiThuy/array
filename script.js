var mang = [];

function hienThiMang() {
  document.getElementById("mangHienTai").innerText = "Mảng: [" + mang.join(", ") + "]";
}

function themSo() {
  var so = Number(document.getElementById("inputNumber").value);
  mang.push(so);
  hienThiMang();
  document.getElementById("inputNumber").value = "";
}

function tongSoDuong() {
  var tong = mang.filter(x => x > 0).reduce((a, b) => a + b, 0);
  document.getElementById("ketQua").innerText = "Tổng số dương: " + tong;
}

function demSoDuong() {
  var count = mang.filter(x => x > 0).length;
  document.getElementById("ketQua").innerText = "Số lượng số dương: " + count;
}

function timSoNhoNhat() {
  if (mang.length === 0) return;
  var min = Math.min(...mang);
  document.getElementById("ketQua").innerText = "Số nhỏ nhất: " + min;
}

function timSoDuongNhoNhat() {
  var duong = mang.filter(x => x > 0);
  if (duong.length === 0) {
    document.getElementById("ketQua").innerText = "Không có số dương nào.";
  } else {
    var min = Math.min(...duong);
    document.getElementById("ketQua").innerText = "Số dương nhỏ nhất: " + min;
  }
}

function timSoChanCuoi() {
  for (var i = mang.length - 1; i >= 0; i--) {
    if (mang[i] % 2 === 0) {
      document.getElementById("ketQua").innerText = "Số chẵn cuối cùng: " + mang[i];
      return;
    }
  }
  document.getElementById("ketQua").innerText = "Không có số chẵn, trả về -1.";
}

function doiCho() {
  var vt1 = Number(document.getElementById("viTri1").value);
  var vt2 = Number(document.getElementById("viTri2").value);
  if (vt1 < mang.length && vt2 < mang.length) {
    var temp = mang[vt1];
    mang[vt1] = mang[vt2];
    mang[vt2] = temp;
    hienThiMang();
    document.getElementById("ketQua").innerText = "Đã đổi vị trí.";
  } else {
    document.getElementById("ketQua").innerText = "Vị trí không hợp lệ.";
  }
}

function sapXepTangDan() {
  mang.sort((a, b) => a - b);
  hienThiMang();
  document.getElementById("ketQua").innerText = "Đã sắp xếp tăng dần.";
}

function laSoNguyenTo(n) {
  if (n < 2) return false;
  for (var i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function timSoNguyenToDauTien() {
  for (var i = 0; i < mang.length; i++) {
    if (laSoNguyenTo(mang[i])) {
      document.getElementById("ketQua").innerText = "Số nguyên tố đầu tiên: " + mang[i];
      return;
    }
  }
  document.getElementById("ketQua").innerText = "Không có số nguyên tố, trả về -1.";
}

function demSoNguyenTrongMangThuc() {
  var input = document.getElementById("inputMangThuc").value;
  var mangThuc = input.split(",").map(Number);
  var dem = mangThuc.filter(x => Number.isInteger(x)).length;
  document.getElementById("ketQua").innerText = "Số lượng số nguyên trong mảng thực: " + dem;
}

function soSanhAmDuong() {
  var duong = mang.filter(x => x > 0).length;
  var am = mang.filter(x => x < 0).length;
  var ketQua = duong > am ? "Số dương nhiều hơn" :
               duong < am ? "Số âm nhiều hơn" :
               "Số lượng âm và dương bằng nhau";
  document.getElementById("ketQua").innerText = ketQua;
}
