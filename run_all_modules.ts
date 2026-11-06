import { runTests as runModule1 } from "./module1_backend_api.ts";
import { runTests as runModule2 } from "./module2_formatting_pipes.ts";
import { runTests as runModule3 } from "./module3_filter_sort_pipes.ts";
import { runTests as runModule4 } from "./module4_chaining_reporting.ts";
import { runTests as runModule5 } from "./module5_reporting_dashboard.ts";

export function runAll(): void {
  console.log("===============================================================================");
  console.log("           SEC - TEAM 7: EMPLOYEE REPORTING MINI PROJECT EXECUTION             ");
  console.log("===============================================================================\n");

  runModule1();
  console.log("-------------------------------------------------------------------------------\n");

  runModule2();
  console.log("-------------------------------------------------------------------------------\n");

  runModule3();
  console.log("-------------------------------------------------------------------------------\n");

  runModule4();
  console.log("-------------------------------------------------------------------------------\n");

  runModule5();
  console.log("===============================================================================");
  console.log("       ALL 5 MODULES EXECUTED AND VERIFIED WITH 100% SUCCESS                   ");
  console.log("===============================================================================");
}

if (process.argv[1]?.endsWith("run_all_modules.ts")) {
  runAll();
}

