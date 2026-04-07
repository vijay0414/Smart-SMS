const xlsx = require("xlsx");

// ─── 1. Attendance Template ─────────────────────────────────────────────────
const attendanceAoa = [
  [],
  ['', '', '', 'V.S.B. ENGINEERING COLLEGE, KARUR'],
  ['', '', '', 'Department of Information Technology'],
  ['', '', '', 'Attendence (date)'],
  ['NAME', 'REGISTER NUMBER', 'PHONE', 'Attendence', 'Remarks'],
  ['varunan k.m',  '922523205172', '9566668691',  'Present', 'Good'],
  ['sudharsan',    '922523205172', '9788626462',  'Absent',  ''],
  ['rajesh',       '922523205172', '8248909490',  'Present', ''],
  ['vijaykumar',   '922523205172', '9788626461',  'Present', 'Good'],
  ['vicky',        '922523205172', '7373855555',  'Absent',  'Inform parents'],
];

const wsA = xlsx.utils.aoa_to_sheet(attendanceAoa);
const wbA = xlsx.utils.book_new();
xlsx.utils.book_append_sheet(wbA, wsA, 'Sheet1');
xlsx.writeFile(wbA, '../frontend/public/Attendance_Template.xlsx');
console.log('Attendance Template created successfully.');

// ─── 2. Wishes / Greetings Template ─────────────────────────────────────────
const wishesAoa = [
  [],
  ['', '', '', 'V.S.B. ENGINEERING COLLEGE, KARUR'],
  ['', '', '', 'Department of Information Technology'],
  [],
  ['NAME', 'REGISTER NUMBER', 'PHONE', 'Wishes'],
  ['varunan k.m',  '922523205172', '9566668691', 'Happy birthday to you! Wishing you a wonderful year ahead.'],
  ['sudharsan',    '922523205172', '9788626462', 'Wishing you a joyful festival. Enjoy the celebration!'],
  ['rajesh',       '922523205172', '8248909490', 'Congratulations on your achievement. Keep up the great work!'],
  ['vijaykumar',   '922523205172', '9788626461', 'Best wishes for your bright future ahead!'],
  ['vicky',        '922523205172', '7373855555', 'Happy birthday to you! Have a great day!'],
];

const wsW = xlsx.utils.aoa_to_sheet(wishesAoa);
const wbW = xlsx.utils.book_new();
xlsx.utils.book_append_sheet(wbW, wsW, 'Sheet1');
xlsx.writeFile(wbW, '../frontend/public/Wishes_Template.xlsx');
console.log('Wishes Template created successfully.');
