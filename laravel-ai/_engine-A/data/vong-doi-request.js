// Response that do TaskHub (trang thai cuoi Module 2) tra ve, ghi bang curl -i
// tren Laravel 13.49 / PHP 8.6.1. Chi giu dong trang thai va vai header chinh.
var DATA = {
 "get2": {
  "head": [
   "HTTP/1.1 200 OK",
   "Content-Type: text/html; charset=utf-8"
  ],
  "title": "App học từ vựng · CodeGym TaskHub",
  "h1": "App học từ vựng"
 },
 "get9": {
  "head": [
   "HTTP/1.1 404 Not Found",
   "Content-Type: text/html; charset=utf-8"
  ],
  "title": "Không tìm thấy · CodeGym TaskHub",
  "h1": "Không tìm thấy trang"
 },
 "post": {
  "head": [
   "HTTP/1.1 405 Method Not Allowed",
   "allow: GET, HEAD",
   "Content-Type: text/html; charset=utf-8"
  ],
  "title": "TaskHub",
  "h1": null
 },
 "abc": {
  "head": [
   "HTTP/1.1 404 Not Found",
   "Content-Type: text/html; charset=utf-8"
  ],
  "title": "Không tìm thấy · CodeGym TaskHub",
  "h1": "Không tìm thấy trang"
 }
};
