// Bài tập tổng hợp
// Bài 1
let age = parseInt(prompt("Mời bạn nhập tuổi hiện tại của bạn:"));
let year = 2025 - age;
console.log(`Tôi năm nay ${year} tuổi`);


// Bài 2
let width = +prompt("Mời bạn nhập chiều dài");
let height = +prompt("Mời bạn nhập chiều rộng");
let area = width * height;
let perimeter = (width + height) * 2;
console.log(`Diện tích của hình chữ nhật là: ${area}`);
console.log(`Chu vi của hình chữ nhật là: ${perimeter}`);

// Bài 3
let num1 = +prompt("Mời bạn nhập số thứ nhất:")
let num2 = +prompt("Mời bạn nhập số thứ 2");
let num3 = +prompt("Mời bạn nhập số thứ 3");
let trungBinhCong = (num1 + num2 + num3) / 3;
console.log(`Trung bình cộng của ba số ${num1}, ${num2}, ${num3} là ${trungBinhCong}`);

// Bài 4
let r = +prompt("Mời bạn nhập bán kính");
let chuVi = 2 * Math.PI * r;
let dienTich = 2 * Math.PI * Math.pow(r, 2);
console.log(`Chu vi hình tròn là: ${chuVi}`);
console.log(`Diện tích hình trong là: ${dienTich}`)


