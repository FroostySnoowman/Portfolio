import { CraftDownUnderCase, MyBreakPointCase } from "./components/work/CaseStudy";
import { mountPortfolio } from "./mount";

if (document.getElementById("root")?.dataset.study === "craft-down-under") {
  mountPortfolio("craft-down-under", CraftDownUnderCase);
} else {
  mountPortfolio("mybreakpoint", MyBreakPointCase);
}
