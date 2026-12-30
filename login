Command:
curl -sS -c session.cookies -w "\nHTTP %{http_code}\n" -X POST -H "Content-Type: application/json" -d '{"username":"bookreview_demo_20261230","password":"demo-only-not-a-real-password"}' http://localhost:5000/customer/login

Output:
{"message":"User successfully logged in."}
HTTP 200
