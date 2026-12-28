// Token va response lay tu lan chay that tren may soan bai (28/12/2026).
// Token da het han; gia tri tren may ban se khac.
window.BLZ_DATA = {
 "an": {
  "email": "an@example.com",
  "password": "Mart@2026",
  "response": {
   "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJDb2RlR3ltTWFydC5DbGllbnRzIiwiaXNzIjoiQ29kZUd5bU1hcnQiLCJleHAiOjE3OTg0NDYzNTMsImlhdCI6MTc5ODQ0Mjc1MywibmJmIjoxNzk4NDQyNzUzLCJzdWIiOiIxIiwiZW1haWwiOiJhbkBleGFtcGxlLmNvbSIsIm5hbWUiOiJOZ3V54buFbiBWxINuIEFuIiwicm9sZSI6IkN1c3RvbWVyIn0.Llg_y8Az09YE8bM_5u5kphl7lbseseD_y65S7CWyYeM",
   "tokenType": "Bearer",
   "expiresAt": "2026-12-28T08:25:53.27799Z"
  },
  "header": "{\"alg\":\"HS256\",\"typ\":\"JWT\"}",
  "payload": "{\"aud\":\"CodeGymMart.Clients\",\"iss\":\"CodeGymMart\",\"exp\":1798446353,\"iat\":1798442753,\"nbf\":1798442753,\"sub\":\"1\",\"email\":\"an@example.com\",\"name\":\"Nguyễn Văn An\",\"role\":\"Customer\"}",
  "parts": [
   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
   "eyJhdWQiOiJDb2RlR3ltTWFydC5DbGllbnRzIiwiaXNzIjoiQ29kZUd5bU1hcnQiLCJleHAiOjE3OTg0NDYzNTMsImlhdCI6MTc5ODQ0Mjc1MywibmJmIjoxNzk4NDQyNzUzLCJzdWIiOiIxIiwiZW1haWwiOiJhbkBleGFtcGxlLmNvbSIsIm5hbWUiOiJOZ3V54buFbiBWxINuIEFuIiwicm9sZSI6IkN1c3RvbWVyIn0",
   "Llg_y8Az09YE8bM_5u5kphl7lbseseD_y65S7CWyYeM"
  ],
  "orders": {
   "status": 200,
   "summary": "{\"items\":[{\"id\":9,...,\"status\":\"Pending\",\"total\":760000.0,...},{\"id\":3,...,\"status\":\"Shipped\",\"total\":350000.0,...},{\"id\":1,...,\"status\":\"Paid\",\"total\":543000.0,...}],\"page\":1,\"pageSize\":10,\"totalCount\":3,\"totalPages\":1}",
   "note": "3 đơn của chính An (#9, #3, #1)"
  }
 },
 "admin": {
  "email": "admin@example.com",
  "password": "Admin@2026",
  "response": {
   "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJDb2RlR3ltTWFydC5DbGllbnRzIiwiaXNzIjoiQ29kZUd5bU1hcnQiLCJleHAiOjE3OTg0NDgyOTQsImlhdCI6MTc5ODQ0NDY5NCwibmJmIjoxNzk4NDQ0Njk0LCJzdWIiOiI2IiwiZW1haWwiOiJhZG1pbkBleGFtcGxlLmNvbSIsIm5hbWUiOiJRdeG6o24gdHLhu4sgQ29kZUd5bSBNYXJ0Iiwicm9sZSI6IkFkbWluIn0.sy5gN0yXXTbVS8FMm5fAc3QjAJXXzhKPJo3L7yv3-_g",
   "tokenType": "Bearer",
   "expiresAt": "2026-12-28T08:58:14.898622Z"
  },
  "header": "{\"alg\":\"HS256\",\"typ\":\"JWT\"}",
  "payload": "{\"aud\":\"CodeGymMart.Clients\",\"iss\":\"CodeGymMart\",\"exp\":1798448294,\"iat\":1798444694,\"nbf\":1798444694,\"sub\":\"6\",\"email\":\"admin@example.com\",\"name\":\"Quản trị CodeGym Mart\",\"role\":\"Admin\"}",
  "parts": [
   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
   "eyJhdWQiOiJDb2RlR3ltTWFydC5DbGllbnRzIiwiaXNzIjoiQ29kZUd5bU1hcnQiLCJleHAiOjE3OTg0NDgyOTQsImlhdCI6MTc5ODQ0NDY5NCwibmJmIjoxNzk4NDQ0Njk0LCJzdWIiOiI2IiwiZW1haWwiOiJhZG1pbkBleGFtcGxlLmNvbSIsIm5hbWUiOiJRdeG6o24gdHLhu4sgQ29kZUd5bSBNYXJ0Iiwicm9sZSI6IkFkbWluIn0",
   "sy5gN0yXXTbVS8FMm5fAc3QjAJXXzhKPJo3L7yv3-_g"
  ],
  "orders": {
   "status": 200,
   "summary": "{\"items\":[{\"id\":10,...},{\"id\":9,...},{\"id\":8,...}, ...],\"page\":1,\"pageSize\":10,\"totalCount\":10,\"totalPages\":1}",
   "note": "Admin thấy đơn của mọi khách (10 đơn)"
  }
 },
 "r401": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.5.2\",\"title\":\"Unauthorized\",\"status\":401,\"traceId\":\"00-...\"}",
 "wrongPw": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.5.2\",\"title\":\"Đăng nhập thất bại\",\"status\":401,\"detail\":\"Email hoặc mật khẩu không đúng.\",\"traceId\":\"00-...\"}"
};
