// js/main.js – Phiếu điểm học viên
// ===== PHẦN 1: Biến và hằng =====
let studentName = "Nguyễn Văn An";
let age = 20;
const PASS_SCORE = 5;           // điểm đạt
const MAX_SCORE = 10;           // điểm tối đa
let note;                       // khai báo nhưng chưa gán giá trị
console.log("Họ tên:", studentName);
console.log("Tuổi:", age);
age = 21;                       // gán lại: giá trị cũ bị ghi đè
console.log("Tuổi sau sinh nhật:", age);
console.log("Ghi chú:", note);

// ===== PHẦN 2: Kiểu dữ liệu và typeof =====
let className = 'JS-01';        // chuỗi dùng nháy đơn
let score1 = 8;                 // số nguyên
let score2 = 6.5;               // số thực
let isActive = true;            // boolean
console.log(typeof studentName);
console.log(typeof className);
console.log(typeof score1);
console.log(typeof score2);
console.log(typeof isActive);
console.log(typeof note);

// ===== PHẦN 3: Toán tử số học và gán =====
let score3 = 9;
let total = score1 + score2 + score3;
let wrongAverage = score1 + score2 + score3 / 3;
let average = (score1 + score2 + score3) / 3;
console.log("Tổng điểm:", total);
console.log("TB (sai):", wrongAverage);
console.log("TB (đúng):", average);
// Đổi 135 phút học ra giờ và phút
let studyMinutes = 135;
let minutes = studyMinutes % 60;
let hours = (studyMinutes - minutes) / 60;
console.log("Thời gian học:", hours, "giờ", minutes, "phút");
// Tăng, giảm 1 đơn vị
let attempts = 0;
attempts++;
attempts++;
console.log("Số lần nộp bài:", attempts);
attempts--;
console.log("Sau khi huỷ 1 lần:", attempts);
// ++ đặt trước và đặt sau
let a = 5;
console.log(a++);
console.log(a);
console.log(++a);
// Toán tử gán kết hợp
let bonus = 10;
bonus += 5; console.log("+=", bonus);
bonus -= 5; console.log("-=", bonus);
bonus *= 5; console.log("*=", bonus);
bonus /= 5; console.log("/=", bonus);
bonus %= 5; console.log("%=", bonus);

// ===== PHẦN 4: Cộng chuỗi =====
let fullInfo = studentName + " - lớp " + className;
console.log(fullInfo);
console.log("5" + 5);
console.log(5 + 5 + "5");
console.log("5" + 5 + 5);
// Dữ liệu nhập từ prompt() luôn là chuỗi
let bonusInput = prompt("Nhập điểm cộng (0 - 1):", "1");
console.log(typeof bonusInput);
console.log("Cộng kiểu chuỗi:", average + bonusInput);
let finalScore = average + Number(bonusInput);
console.log("Điểm cuối:", finalScore);

// ===== PHẦN 5: So sánh, logic, độ ưu tiên =====
let attendance = 90;            // % chuyên cần
let isPassed = average >= PASS_SCORE;
console.log("Đạt:", isPassed);
console.log(average > MAX_SCORE);
// == so sánh giá trị, === so sánh cả giá trị và kiểu
console.log("8" == 8);
console.log("8" === 8);
console.log("8" != 8);
console.log("8" !== 8);
// Logic: học bổng khi TB >= 8 VÀ chuyên cần >= 80%
let isScholarship = average >= 8 && attendance >= 80;
let isHonorable = average >= 8 || attendance >= 80;
console.log("Học bổng:", isScholarship);
console.log("Khen thưởng:", isHonorable);
console.log("Chưa đạt:", !isPassed);
// Độ ưu tiên (ví dụ trong slide)
let x = 5;
let y = 10;
let z = (++x * y) < 5 * 10 && 6 > 3;
console.log("z =", z);

// ===== PHẦN 6: Hiển thị lên trang =====
const reportElement = document.getElementById("report");
reportElement.textContent = "Học viên " + studentName + " | Điểm TB: " + average + " | Đạt: " + isPassed + " | Học bổng: " + isScholarship;