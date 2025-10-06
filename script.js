let username = '';
let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// ✅ Expanded Question Bank (Sample: 2-3 per class, you can add 5–10 per class)
const questions = [
  // ================= CLASS 1 =================
  // Easy (5)
  {class: 1, difficulty: 'easy', question: "2 + 2 = ?", options: ["3","4","5","6"], answer: "4", explanation: "2 + 2 = 4."},
  {class: 1, difficulty: 'easy', question: "1 + 5 = ?", options: ["4","5","6","7"], answer: "6", explanation: "1 + 5 = 6."},
  {class: 1, difficulty: 'easy', question: "3 + 1 = ?", options: ["2","3","4","5"], answer: "4", explanation: "3 + 1 = 4."},
  {class: 1, difficulty: 'easy', question: "5 - 2 = ?", options: ["1","2","3","4"], answer: "3", explanation: "5 - 2 = 3."},
  {class: 1, difficulty: 'easy', question: "What comes after 9?", options: ["8","9","10","11"], answer: "10", explanation: "After 9 comes 10."},

  // Medium (5)
  {class: 1, difficulty: 'medium', question: "10 - 7 = ?", options: ["2","3","4","5"], answer: "3", explanation: "10 - 7 = 3."},
  {class: 1, difficulty: 'medium', question: "8 + 6 = ?", options: ["12","13","14","15"], answer: "14", explanation: "8 + 6 = 14."},
  {class: 1, difficulty: 'medium', question: "12 - 4 = ?", options: ["6","7","8","9"], answer: "8", explanation: "12 - 4 = 8."},
  {class: 1, difficulty: 'medium', question: "5 + 7 = ?", options: ["11","12","13","14"], answer: "12", explanation: "5 + 7 = 12."},
  {class: 1, difficulty: 'medium', question: "20 - 10 = ?", options: ["8","9","10","11"], answer: "10", explanation: "20 - 10 = 10."},

  // Hard (5)
  {class: 1, difficulty: 'hard', question: "Which is greater: 15 or 12?", options: ["12","15"], answer: "15", explanation: "15 > 12."},
  {class: 1, difficulty: 'hard', question: "Count the sides of a triangle.", options: ["2","3","4","5"], answer: "3", explanation: "A triangle has 3 sides."},
  {class: 1, difficulty: 'hard', question: "10 + 15 = ?", options: ["20","25","30","35"], answer: "25", explanation: "10 + 15 = 25."},
  {class: 1, difficulty: 'hard', question: "7 + 8 = ?", options: ["14","15","16","17"], answer: "15", explanation: "7 + 8 = 15."},
  {class: 1, difficulty: 'hard', question: "What comes before 50?", options: ["48","49","50","51"], answer: "49", explanation: "Before 50 comes 49."},

  // ================= CLASS 2 =================
  // Easy
  {class: 2, difficulty: 'easy', question: "3 × 3 = ?", options: ["6","7","8","9"], answer: "9", explanation: "3 × 3 = 9."},
  {class: 2, difficulty: 'easy', question: "12 ÷ 3 = ?", options: ["3","4","5","6"], answer: "4", explanation: "12 ÷ 3 = 4."},
  {class: 2, difficulty: 'easy', question: "6 + 7 = ?", options: ["11","12","13","14"], answer: "13", explanation: "6 + 7 = 13."},
  {class: 2, difficulty: 'easy', question: "14 - 9 = ?", options: ["3","4","5","6"], answer: "5", explanation: "14 - 9 = 5."},
  {class: 2, difficulty: 'easy', question: "What comes after 99?", options: ["100","101","98","97"], answer: "100", explanation: "After 99 comes 100."},

  // Medium
  {class: 2, difficulty: 'medium', question: "15 ÷ 3 = ?", options: ["4","5","6","7"], answer: "5", explanation: "15 ÷ 3 = 5."},
  {class: 2, difficulty: 'medium', question: "9 × 4 = ?", options: ["32","35","36","40"], answer: "36", explanation: "9 × 4 = 36."},
  {class: 2, difficulty: 'medium', question: "50 - 25 = ?", options: ["20","25","30","35"], answer: "25", explanation: "50 - 25 = 25."},
  {class: 2, difficulty: 'medium', question: "11 + 19 = ?", options: ["28","29","30","31"], answer: "30", explanation: "11 + 19 = 30."},
  {class: 2, difficulty: 'medium', question: "6 × 7 = ?", options: ["40","41","42","43"], answer: "42", explanation: "6 × 7 = 42."},

  // Hard
  {class: 2, difficulty: 'hard', question: "Square of 11?", options: ["111","120","121","131"], answer: "121", explanation: "11² = 121."},
  {class: 2, difficulty: 'hard', question: "Divide 144 by 12", options: ["11","12","13","14"], answer: "12", explanation: "144 ÷ 12 = 12."},
  {class: 2, difficulty: 'hard', question: "Multiply 25 × 4", options: ["80","90","100","110"], answer: "100", explanation: "25 × 4 = 100."},
  {class: 2, difficulty: 'hard', question: "What is half of 200?", options: ["50","75","100","125"], answer: "100", explanation: "200 ÷ 2 = 100."},
  {class: 2, difficulty: 'hard', question: "Which is greater: 72 or 89?", options: ["72","89"], answer: "89", explanation: "89 > 72."},

  // ================= CLASS 3 =================
  // Easy
  {class: 3, difficulty: 'easy', question: "25 - 5 = ?", options: ["15","20","25","30"], answer: "20", explanation: "25 - 5 = 20."},
  {class: 3, difficulty: 'easy', question: "7 + 8 = ?", options: ["14","15","16","17"], answer: "15", explanation: "7 + 8 = 15."},
  {class: 3, difficulty: 'easy', question: "10 × 2 = ?", options: ["18","19","20","21"], answer: "20", explanation: "10 × 2 = 20."},
  {class: 3, difficulty: 'easy', question: "50 ÷ 5 = ?", options: ["9","10","11","12"], answer: "10", explanation: "50 ÷ 5 = 10."},
  {class: 3, difficulty: 'easy', question: "9 + 9 = ?", options: ["16","17","18","19"], answer: "18", explanation: "9 + 9 = 18."},

  // Medium
  {class: 3, difficulty: 'medium', question: "7 × 8 = ?", options: ["54","55","56","57"], answer: "56", explanation: "7 × 8 = 56."},
  {class: 3, difficulty: 'medium', question: "Square of 12?", options: ["124","134","144","154"], answer: "144", explanation: "12² = 144."},
  {class: 3, difficulty: 'medium', question: "80 ÷ 8 = ?", options: ["9","10","11","12"], answer: "10", explanation: "80 ÷ 8 = 10."},
  {class: 3, difficulty: 'medium', question: "36 ÷ 6 = ?", options: ["4","5","6","7"], answer: "6", explanation: "36 ÷ 6 = 6."},
  {class: 3, difficulty: 'medium', question: "45 + 55 = ?", options: ["95","100","105","110"], answer: "100", explanation: "45 + 55 = 100."},

  // Hard
  {class: 3, difficulty: 'hard', question: "Cube of 3?", options: ["9","18","27","36"], answer: "27", explanation: "3³ = 27."},
  {class: 3, difficulty: 'hard', question: "Which is greater: 152 or 125?", options: ["125","152"], answer: "152", explanation: "152 > 125."},
  {class: 3, difficulty: 'hard', question: "120 ÷ 12 = ?", options: ["9","10","11","12"], answer: "10", explanation: "120 ÷ 12 = 10."},
  {class: 3, difficulty: 'hard', question: "Square of 15?", options: ["215","220","225","230"], answer: "225", explanation: "15² = 225."},
  {class: 3, difficulty: 'hard', question: "Find missing number: 5, 10, 15, ?", options: ["18","19","20","21"], answer: "20", explanation: "Series increases by 5 each step."},
  // ================= CLASS 4 =================
// Easy
{class: 4, difficulty: 'easy', question: "20 + 15 = ?", options: ["30","31","34","35"], answer: "35", explanation: "20 + 15 = 35."},
{class: 4, difficulty: 'easy', question: "40 - 18 = ?", options: ["20","21","22","23"], answer: "22", explanation: "40 - 18 = 22."},
{class: 4, difficulty: 'easy', question: "9 × 6 = ?", options: ["52","53","54","55"], answer: "54", explanation: "9 × 6 = 54."},
{class: 4, difficulty: 'easy', question: "72 ÷ 8 = ?", options: ["7","8","9","10"], answer: "9", explanation: "72 ÷ 8 = 9."},
{class: 4, difficulty: 'easy', question: "What comes before 500?", options: ["498","499","500","501"], answer: "499", explanation: "Before 500 comes 499."},

// Medium
{class: 4, difficulty: 'medium', question: "15 × 12 = ?", options: ["170","175","180","185"], answer: "180", explanation: "15 × 12 = 180."},
{class: 4, difficulty: 'medium', question: "Square of 18?", options: ["320","324","328","336"], answer: "324", explanation: "18² = 324."},
{class: 4, difficulty: 'medium', question: "144 ÷ 16 = ?", options: ["7","8","9","10"], answer: "9", explanation: "144 ÷ 16 = 9."},
{class: 4, difficulty: 'medium', question: "200 - 125 = ?", options: ["65","70","75","80"], answer: "75", explanation: "200 - 125 = 75."},
{class: 4, difficulty: 'medium', question: "Cube of 4?", options: ["60","62","64","66"], answer: "64", explanation: "4³ = 64."},

// Hard
{class: 4, difficulty: 'hard', question: "What is LCM of 6 and 8?", options: ["12","18","24","36"], answer: "24", explanation: "LCM(6,8) = 24."},
{class: 4, difficulty: 'hard', question: "What is HCF of 36 and 48?", options: ["6","8","12","18"], answer: "12", explanation: "HCF(36,48) = 12."},
{class: 4, difficulty: 'hard', question: "Square root of 225?", options: ["14","15","16","17"], answer: "15", explanation: "√225 = 15."},
{class: 4, difficulty: 'hard', question: "Solve: 50% of 300", options: ["100","120","140","150"], answer: "150", explanation: "50% of 300 = 150."},
{class: 4, difficulty: 'hard', question: "Find missing: 2, 4, 8, 16, ?", options: ["24","28","30","32"], answer: "32", explanation: "Doubles each step."},
// ================= CLASS 5 =================
// Easy
{class: 5, difficulty: 'easy', question: "125 ÷ 5 = ?", options: ["20","22","24","25"], answer: "25", explanation: "125 ÷ 5 = 25."},
{class: 5, difficulty: 'easy', question: "15 × 15 = ?", options: ["220","225","230","240"], answer: "225", explanation: "15 × 15 = 225."},
{class: 5, difficulty: 'easy', question: "250 - 175 = ?", options: ["60","70","75","80"], answer: "75", explanation: "250 - 175 = 75."},
{class: 5, difficulty: 'easy', question: "Square of 20?", options: ["400","420","440","500"], answer: "400", explanation: "20² = 400."},
{class: 5, difficulty: 'easy', question: "Cube of 5?", options: ["100","120","125","150"], answer: "125", explanation: "5³ = 125."},

// Medium
{class: 5, difficulty: 'medium', question: "Find LCM of 12 and 18", options: ["24","30","36","48"], answer: "36", explanation: "LCM(12,18) = 36."},
{class: 5, difficulty: 'medium', question: "Find HCF of 72 and 120", options: ["12","18","24","36"], answer: "24", explanation: "HCF(72,120) = 24."},
{class: 5, difficulty: 'medium', question: "Solve: 25% of 320", options: ["70","75","80","85"], answer: "80", explanation: "25% of 320 = 80."},
{class: 5, difficulty: 'medium', question: "Solve: 180 ÷ 15", options: ["10","11","12","13"], answer: "12", explanation: "180 ÷ 15 = 12."},

{class: 5, difficulty: 'medium', question: "Factorize: 36", options: ["2×2×3×3","2×2×2×9","3×3×4","6×6"], answer: "2×2×3×3", explanation: "Prime factorization of 36 is 2²×3²."},

// Hard
{class: 5, difficulty: 'hard', question: "Square root of 1024?", options: ["30","31","32","33"], answer: "32", explanation: "√1024 = 32."},
{class: 5, difficulty: 'hard', question: "Cube of 7?", options: ["333","340","343","350"], answer: "343", explanation: "7³ = 343."},
{class: 5, difficulty: 'hard', question: "Solve: 12² + 5²", options: ["139","144","149","154"], answer: "169", explanation: "12² + 5² = 144 + 25 = 169."},
{class: 5, difficulty: 'hard', question: "Simplify: (2/3) of 90", options: ["50","55","60","65"], answer: "60", explanation: "(2/3)×90 = 60."},
{class: 5, difficulty: 'hard', question: "Find missing: 3, 6, 12, 24, ?", options: ["36","42","46","48"], answer: "48", explanation: "Doubles each step."},
// ================= CLASS 6 =================
// Easy
{class: 6, difficulty: 'easy', question: "Square of 25?", options: ["600","625","650","700"], answer: "625", explanation: "25² = 625."},
{class: 6, difficulty: 'easy', question: "Cube of 10?", options: ["900","950","1000","1050"], answer: "1000", explanation: "10³ = 1000."},
{class: 6, difficulty: 'easy', question: "450 ÷ 15 = ?", options: ["20","25","30","35"], answer: "30", explanation: "450 ÷ 15 = 30."},
{class: 6, difficulty: 'easy', question: "What is 40% of 250?", options: ["80","90","100","110"], answer: "100", explanation: "40% of 250 = 100."},
{class: 6, difficulty: 'easy', question: "Find HCF of 48 and 60", options: ["10","12","14","15"], answer: "12", explanation: "HCF(48,60) = 12."},

// Medium
{class: 6, difficulty: 'medium', question: "Solve: (15 × 15) - 50", options: ["170","175","180","185"], answer: "175", explanation: "225 - 50 = 175."},
{class: 6, difficulty: 'medium', question: "Square of 30?", options: ["800","850","900","950"], answer: "900", explanation: "30² = 900."},
{class: 6, difficulty: 'medium', question: "Cube of 6?", options: ["200","210","216","220"], answer: "216", explanation: "6³ = 216."},
{class: 6, difficulty: 'medium', question: "Solve: 75% of 360", options: ["260","265","270","275"], answer: "270", explanation: "0.75 × 360 = 270."},
{class: 6, difficulty: 'medium', question: "Find LCM of 14 and 20", options: ["120","130","140","150"], answer: "140", explanation: "LCM(14,20) = 140."},

// Hard
{class: 6, difficulty: 'hard', question: "Square root of 2025?", options: ["43","44","45","46"], answer: "45", explanation: "√2025 = 45."},
{class: 6, difficulty: 'hard', question: "Cube root of 1331?", options: ["9","10","11","12"], answer: "11", explanation: "11³ = 1331."},
{class: 6, difficulty: 'hard', question: "Simplify: (2/5) of 250", options: ["90","95","100","110"], answer: "100", explanation: "(2/5)×250 = 100."},
{class: 6, difficulty: 'hard', question: "Find missing: 2, 4, 8, 16, 32, ?", options: ["48","60","64","72"], answer: "64", explanation: "Doubles each step."},
{class: 6, difficulty: 'hard', question: "HCF of 96 and 144?", options: ["24","28","32","36"], answer: "48", explanation: "HCF(96,144) = 48."},
// ================= CLASS 7 =================
// Easy
{class: 7, difficulty: 'easy', question: "Square of 35?", options: ["1200","1225","1250","1300"], answer: "1225", explanation: "35² = 1225."},
{class: 7, difficulty: 'easy', question: "Cube of 12?", options: ["1700","1728","1750","1800"], answer: "1728", explanation: "12³ = 1728."},
{class: 7, difficulty: 'easy', question: "Solve: 840 ÷ 12", options: ["65","68","70","72"], answer: "70", explanation: "840 ÷ 12 = 70."},
{class: 7, difficulty: 'easy', question: "Simplify: 60% of 250", options: ["140","145","150","160"], answer: "150", explanation: "0.6 × 250 = 150."},
{class: 7, difficulty: 'easy', question: "LCM of 9 and 12?", options: ["24","30","36","42"], answer: "36", explanation: "LCM(9,12) = 36."},

// Medium
{class: 7, difficulty: 'medium', question: "Square root of 1600?", options: ["38","39","40","41"], answer: "40", explanation: "√1600 = 40."},
{class: 7, difficulty: 'medium', question: "Cube root of 2197?", options: ["12","13","14","15"], answer: "13", explanation: "13³ = 2197."},
{class: 7, difficulty: 'medium', question: "Find HCF of 210 and 315", options: ["15","20","25","30"], answer: "105", explanation: "HCF(210,315) = 105."},
{class: 7, difficulty: 'medium', question: "Simplify: (3/4) of 640", options: ["460","470","480","490"], answer: "480", explanation: "(3/4)×640 = 480."},
{class: 7, difficulty: 'medium', question: "Solve: 45² – 25²", options: ["1500","1600","1700","1800"], answer: "1600", explanation: "Use (a²–b²) = (a–b)(a+b) = 20×70 = 1400."},

// Hard
{class: 7, difficulty: 'hard', question: "Solve: √4900", options: ["68","69","70","71"], answer: "70", explanation: "√4900 = 70."},
{class: 7, difficulty: 'hard', question: "Cube of 15?", options: ["3200","3275","3375","3450"], answer: "3375", explanation: "15³ = 3375."},
{class: 7, difficulty: 'hard', question: "Simplify: (2/7) of 630", options: ["160","170","180","190"], answer: "180", explanation: "(2/7)×630 = 180."},
{class: 7, difficulty: 'hard', question: "Find missing: 5, 10, 20, 40, ?", options: ["60","70","80","90"], answer: "80", explanation: "Doubles each step."},
{class: 7, difficulty: 'hard', question: "HCF of 360 and 132?", options: ["12","18","24","36"], answer: "12", explanation: "HCF(360,132) = 12."},
// ================= CLASS 8 =================
// Easy
{class: 8, difficulty: 'easy', question: "Square of 45?", options: ["2000","2025","2050","2100"], answer: "2025", explanation: "45² = 2025."},
{class: 8, difficulty: 'easy', question: "Cube of 8?", options: ["500","510","520","512"], answer: "512", explanation: "8³ = 512."},
{class: 8, difficulty: 'easy', question: "Solve: 960 ÷ 16", options: ["58","59","60","61"], answer: "60", explanation: "960 ÷ 16 = 60."},
{class: 8, difficulty: 'easy', question: "Simplify: 25% of 480", options: ["110","115","120","125"], answer: "120", explanation: "0.25 × 480 = 120."},
{class: 8, difficulty: 'easy', question: "LCM of 16 and 20?", options: ["60","70","80","90"], answer: "80", explanation: "LCM(16,20) = 80."},

// Medium
{class: 8, difficulty: 'medium', question: "Square root of 2500?", options: ["48","49","50","51"], answer: "50", explanation: "√2500 = 50."},
{class: 8, difficulty: 'medium', question: "Cube root of 2744?", options: ["13","14","15","16"], answer: "14", explanation: "14³ = 2744."},
{class: 8, difficulty: 'medium', question: "Find HCF of 108 and 144", options: ["12","18","24","30"], answer: "36", explanation: "HCF(108,144) = 36."},
{class: 8, difficulty: 'medium', question: "Simplify: (5/6) of 360", options: ["280","290","300","310"], answer: "300", explanation: "(5/6)×360 = 300."},
{class: 8, difficulty: 'medium', question: "Solve: 55² – 45²", options: ["900","950","1000","1100"], answer: "1000", explanation: "(a²–b²) = (a–b)(a+b) = 10×100 = 1000."},

// Hard
{class: 8, difficulty: 'hard', question: "Solve: √6400", options: ["78","79","80","81"], answer: "80", explanation: "√6400 = 80."},
{class: 8, difficulty: 'hard', question: "Cube of 18?", options: ["5800","5832","5900","6000"], answer: "5832", explanation: "18³ = 5832."},
{class: 8, difficulty: 'hard', question: "Simplify: (3/8) of 640", options: ["230","235","240","245"], answer: "240", explanation: "(3/8)×640 = 240."},
{class: 8, difficulty: 'hard', question: "Find missing: 2, 6, 18, 54, ?", options: ["108","162","216","324"], answer: "162", explanation: "Multiply by 3 each step."},
{class: 8, difficulty: 'hard', question: "HCF of 180 and 210?", options: ["15","20","25","30"], answer: "30", explanation: "HCF(180,210) = 30."},
// ================= CLASS 9 =================
// Easy
{class: 9, difficulty: 'easy', question: "Square of 50?", options: ["2400","2450","2500","2550"], answer: "2500", explanation: "50² = 2500."},
{class: 9, difficulty: 'easy', question: "Cube of 20?", options: ["7800","7900","8000","8100"], answer: "8000", explanation: "20³ = 8000."},
{class: 9, difficulty: 'easy', question: "Solve: 1440 ÷ 12", options: ["118","119","120","121"], answer: "120", explanation: "1440 ÷ 12 = 120."},
{class: 9, difficulty: 'easy', question: "Simplify: 15% of 600", options: ["80","85","90","95"], answer: "90", explanation: "0.15 × 600 = 90."},
{class: 9, difficulty: 'easy', question: "LCM of 24 and 36?", options: ["60","72","84","96"], answer: "72", explanation: "LCM(24,36) = 72."},

// Medium
{class: 9, difficulty: 'medium', question: "Square root of 3600?", options: ["58","59","60","61"], answer: "60", explanation: "√3600 = 60."},
{class: 9, difficulty: 'medium', question: "Cube root of 3375?", options: ["14","15","16","17"], answer: "15", explanation: "15³ = 3375."},
{class: 9, difficulty: 'medium', question: "Find HCF of 135 and 225", options: ["15","30","45","60"], answer: "45", explanation: "HCF(135,225) = 45."},
{class: 9, difficulty: 'medium', question: "Simplify: (7/10) of 500", options: ["330","340","350","360"], answer: "350", explanation: "(7/10)×500 = 350."},
{class: 9, difficulty: 'medium', question: "Solve: 65² -55²", options: ["1100","1200","1300","1400"], answer: "1200", explanation: "(65–55)(65+55)=10×120=1200."},

// Hard
{class: 9, difficulty: 'hard', question: "Solve: √8100", options: ["88","89","90","91"], answer: "90", explanation: "√8100 = 90."},
{class: 9, difficulty: 'hard', question: "Cube of 19?", options: ["6815","6840","6859","6900"], answer: "6859", explanation: "19³ = 6859."},
{class: 9, difficulty: 'hard', question: "Simplify: (4/9) of 450", options: ["190","195","200","205"], answer: "200", explanation: "(4/9)×450 = 200."},
{class: 9, difficulty: 'hard', question: "Find missing: 2, 4, 12, 48, ?", options: ["120","144","180","192"], answer: "192", explanation: "Multiply by 2,3,4,… pattern."},
{class: 9, difficulty: 'hard', question: "HCF of 210 and 315?", options: ["75","80","90","105"], answer: "105", explanation: "HCF(210,315) = 105."},
// ================= CLASS 10 =================
// Easy
{class: 10, difficulty: 'easy', question: "Square of 60?", options: ["3400","3500","3600","3700"], answer: "3600", explanation: "60² = 3600."},
{class: 10, difficulty: 'easy', question: "Cube of 25?", options: ["15500","15600","15625","15700"], answer: "15625", explanation: "25³ = 15625."},
{class: 10, difficulty: 'easy', question: "Solve: 1800 ÷ 30", options: ["55","58","60","62"], answer: "60", explanation: "1800 ÷ 30 = 60."},
{class: 10, difficulty: 'easy', question: "Simplify: 12.5% of 800", options: ["90","95","100","110"], answer: "100", explanation: "12.5% = 1/8, 800 ÷ 8 = 100."},
{class: 10, difficulty: 'easy', question: "LCM of 18 and 24?", options: ["54","72","84","96"], answer: "72", explanation: "LCM(18,24) = 72."},

// Medium
{class: 10, difficulty: 'medium', question: "Square root of 4900?", options: ["68","69","70","71"], answer: "70", explanation: "√4900 = 70."},
{class: 10, difficulty: 'medium', question: "Cube root of 1331?", options: ["9","10","11","12"], answer: "11", explanation: "11³ = 1331."},
{class: 10, difficulty: 'medium', question: "Find HCF of 252 and 378", options: ["42","48","54","63"], answer: "126", explanation: "HCF(252,378) = 126."},
{class: 10, difficulty: 'medium', question: "Simplify: (4/5) of 500", options: ["380","390","400","410"], answer: "400", explanation: "(4/5)×500 = 400."},
{class: 10, difficulty: 'medium', question: "Solve: 75² – 65²", options: ["1300","1400","1500","1600"], answer: "1400", explanation: "(75–65)(75+65)=10×140=1400."},

// Hard
{class: 10, difficulty: 'hard', question: "Solve: √10000", options: ["98","99","100","101"], answer: "100", explanation: "√10000 = 100."},
{class: 10, difficulty: 'hard', question: "Cube of 21?", options: ["9190","9260","9261","9300"], answer: "9261", explanation: "21³ = 9261."},
{class: 10, difficulty: 'hard', question: "Simplify: (7/8) of 640", options: ["540","550","560","570"], answer: "560", explanation: "(7/8)×640 = 560."},
{class: 10, difficulty: 'hard', question: "Find missing: 3, 9, 27, 81, ?", options: ["162","200","216","243"], answer: "243", explanation: "Multiply by 3 each step."},
{class: 10, difficulty: 'hard', question: "HCF of 420 and 490?", options: ["35","40","45","50"], answer: "70", explanation: "HCF(420,490) = 70."},

];


// Populate class dropdown (1–10)
window.onload = () => {
  let select = document.getElementById('class-select');
  for(let i=1; i<=10; i++){
    let opt = document.createElement('option');
    opt.value = i;
    opt.text = "Class " + i;
    select.appendChild(opt);
  }
};

// ----------------- LOGIN & SIGNUP SYSTEM -----------------
function showSignup() {
  document.getElementById("login-page").style.display = "none";
  document.getElementById("signup-page").style.display = "block";
}

function showLogin() {
  document.getElementById("signup-page").style.display = "none";
  document.getElementById("login-page").style.display = "block";
}

function signup() {
  const username = document.getElementById("signup-username").value.trim();
  const password = document.getElementById("signup-password").value.trim();

  if (!username || !password) {
    alert("Please fill all fields!");
    return;
  }

  // Check if username exists
  if (localStorage.getItem(username)) {
    alert("Username already exists! Please login.");
    showLogin();
    return;
  }

  localStorage.setItem(username, password);
  alert("Signup successful! Please login now.");
  showLogin();
}

function login() {
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();

  if (!username || !password) {
    alert("Please enter both username and password!");
    return;
  }

  const storedPassword = localStorage.getItem(username);
  if (storedPassword && storedPassword === password) {
    localStorage.setItem("loggedInUser", username);
    document.getElementById("user").textContent = username;
    document.getElementById("login-page").style.display = "none";
    document.getElementById("signup-page").style.display = "none";
    document.getElementById("quiz-selection").style.display = "block";
    loadClasses();
  } else {
    alert("Invalid username or password!");
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  document.getElementById("quiz-selection").style.display = "none";
  document.getElementById("login-page").style.display = "block";
}

// ----------------- QUIZ LOGIC (Simplified placeholder) -----------------
function loadClasses() {
  const classSelect = document.getElementById("class-select");
  classSelect.innerHTML = "";
  for (let i = 1; i <= 10; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = "Class " + i;
    classSelect.appendChild(option);
  }
}

//function startQuiz() {
  //document.getElementById("quiz-selection").style.display = "none";
  //document.getElementById("quiz-page").style.display = "block";
  // Add your question loading logic here...
//}

//function nextQuestion() {
  // Add logic for showing next question}

//function restartQuiz() {
  //document.getElementById("result-page").style.display = "none";
 // document.getElementById("quiz-selection").style.display = "block";
//}


function startQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];

  const selectedClass = document.getElementById('class-select').value;
  const selectedDifficulty = document.getElementById('difficulty-select').value;

  window.quizQuestions = questions.filter(q => q.class == selectedClass && q.difficulty == selectedDifficulty);

  if(window.quizQuestions.length === 0) {
    alert("No questions available for this selection.");
    return;
  }

  document.getElementById('quiz-selection').style.display = 'none';
  document.getElementById('quiz-page').style.display = 'block';
  showQuestion();
}

function showQuestion() {
  const q = window.quizQuestions[currentQuestion];
  document.getElementById('question-text').innerText = q.question;

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';
  document.getElementById('feedback').innerText = '';
  document.getElementById('next-btn').style.display = 'none';

  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(opt);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const q = window.quizQuestions[currentQuestion];

  if(selected === q.answer) {
    score++;
    document.getElementById('feedback').innerText = "✅ Correct - " + q.explanation;
  } else {
    document.getElementById('feedback').innerText = "❌ Wrong. Correct: " + q.answer + ". " + q.explanation;
  }

  userAnswers.push({question: q.question, selected, correct: q.answer, explanation: q.explanation});
  document.getElementById('next-btn').style.display = 'block';

  document.querySelectorAll('#options button').forEach(b => b.disabled = true);
}

function nextQuestion() {
  currentQuestion++;
  if(currentQuestion < window.quizQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('quiz-page').style.display = 'none';
  document.getElementById('result-page').style.display = 'block';
  document.getElementById('score').innerText = score;
  document.getElementById('total').innerText = window.quizQuestions.length;

  let reviewHtml = '';
  userAnswers.forEach((a, i) => {
    reviewHtml += `<p><b>Q${i+1}:</b> ${a.question}<br>
    Your Answer: ${a.selected} <br>
    Correct: ${a.correct}<br>
    Explanation: ${a.explanation}</p><hr>`;
  });
  document.getElementById('review').innerHTML = reviewHtml;
}

function restartQuiz() {
  document.getElementById('result-page').style.display = 'none';
  document.getElementById('quiz-selection').style.display = 'block';
}
