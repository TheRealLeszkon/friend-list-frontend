export async function loginUser(username = "mike", password = "mike") {
  const tokenJsonResponse = await fetch("http://localhost:8080/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: username,
      password: password,
    }),
  });
  if (!tokenJsonResponse.ok) {
    console.log(tokenJsonResponse.status);
    console.log("Cant connect to server/something went wrong");
  }
  const token = await tokenJsonResponse.json();
  return token.token;
}

async function test() {
  const data = await loginUser();
  console.log(data);
}
test();
