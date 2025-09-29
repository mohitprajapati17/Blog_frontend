import axios from "axios";
const instance  = axios.create({
    baseURL:"http://localhost:8080",
});

instance.interceptors.request.use((config )=>{
    const token = localStorage.getItem("JWT_TOKEN");

  // Skip adding token for public endpoints
  const publicPaths = ["/signup", "/login"];
  const isPublic = publicPaths.some((path) => config.url?.includes(path));

  if (token && !isPublic) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  console.log("Request config:", {
    url: config.url,
    method: config.method,
    headers: config.headers,
    data: config.data,
  });

  return config;
})

export default instance;