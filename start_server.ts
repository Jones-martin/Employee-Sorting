import { createEmployeeServer } from "./backend_api.ts";

const PORT = 3000;
const server = createEmployeeServer();

server.listen(PORT, () => {
  console.log(`Backend API server running at http://localhost:${PORT}`);
  console.log(`API Endpoint: http://localhost:${PORT}/api/employees`);
  console.log(`Angular frontend connects via proxy on port 4200`);
});
