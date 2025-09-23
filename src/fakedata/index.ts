export async function responseLogin() {
  return {
    success: true,
    timestamp: new Date().toISOString(),
    path: "/",
    data: {
      id: "string",
      name: "string",
      email: "string",
      token: "string",
    },
  };
}
