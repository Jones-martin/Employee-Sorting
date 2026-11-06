import http from "node:http";
import url from "node:url";
import type { QueryParams } from "./module1_backend_api.ts";
import { queryEmployees } from "./module1_backend_api.ts";
import { EmployeeReportingDashboard } from "./module5_reporting_dashboard.ts";

const PORT = 3000;
const dashboard = new EmployeeReportingDashboard();

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url || "", true);
  const pathname = parsedUrl.pathname || "";

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (pathname === "/api/employees" && req.method === "GET") {
    const q = parsedUrl.query;
    const params: QueryParams = {
      department: typeof q.department === "string" ? q.department : undefined,
      sortBy: typeof q.sortBy === "string" ? q.sortBy : undefined,
      order: q.order === "desc" ? "desc" : (q.order === "asc" ? "asc" : undefined),
      page: q.page ? parseInt(String(q.page), 10) : undefined,
      limit: q.limit ? parseInt(String(q.limit), 10) : undefined,
      search: typeof q.search === "string" ? q.search : undefined
    };

    const response = queryEmployees(params);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response, null, 2));
    return;
  }

  if ((pathname === "/" || pathname === "/report") && req.method === "GET") {
    const html = dashboard.generateFullHtmlPage();
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(html);
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Endpoint not found" }));
});

server.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
  console.log(`API Endpoint: /api/employees`);
  console.log(`Web Dashboard: /report`);
});
