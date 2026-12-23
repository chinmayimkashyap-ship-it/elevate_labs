// Walks through Task 4. Run from the repo root: node task4-git-workflow/run-task4.js
const { execSync, exec } = require("child_process");
const fs = require("fs");
const readline = require("readline");

const REPO = "https://github.com/chinmayimkashyap-ship-it/elevate_labs";
const DIR = "task4-git-workflow";
const RECIPE = DIR + "/recipe.txt";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (text) => new Promise((done) => rl.question("\n>>> " + text + " Then press Enter. ", done));

function git(args) {
  console.log("\n$ git " + args);
  execSync("git " + args, { stdio: "inherit" });
}
const read = (args) => execSync("git " + args).toString().trim();
function works(args) {
  try { execSync("git " + args, { stdio: "ignore" }); return true; } catch { return false; }
}
function open(url) {
  console.log("\n" + url);
  if (process.platform === "win32") exec('start "" "' + url + '"');
}
function spice(text) {
  const old = fs.readFileSync(RECIPE, "utf8");
  fs.writeFileSync(RECIPE, old.replace(/Spice: .*/, "Spice: " + text));
}

async function pullRequest(head, base) {
  git("push -u origin " + head);
  open(REPO + "/compare/" + base + "..." + head + "?expand=1");
  while (true) {
    await ask("In the browser: Create pull request, then Merge pull request, then Confirm merge.");
    git("fetch origin");
    if (works("merge-base --is-ancestor " + head + " origin/" + base)) break;
    console.log("That pull request is not merged yet.");
  }
  git("checkout " + base);
  git("pull --ff-only origin " + base);
}

async function main() {
  if (read("status --porcelain --untracked-files=no")) {
    throw new Error('You have uncommitted changes. Run: git commit -am "Save earlier work"');
  }
  if (works("rev-parse --verify dev")) {
    throw new Error("A dev branch already exists. Paste the output of: git branch -a");
  }
  git("checkout main");
  git("pull origin main");
  git('tag -a v0.9 -m "Before Task 4"');
  git("push origin main v0.9");

  git("checkout -b dev");
  git("push -u origin dev");

  git("checkout -b feature/stall");
  git("add " + DIR);
  git('commit -m "Add chai recipe project for Task 4"');
  git("add task6-github-pages .nojekyll");
  git('commit -m "Add chai stall page for Task 6"');
  await pullRequest("feature/stall", "dev");

  git("checkout -b feature/ginger");
  spice("ginger");
  git('commit -am "Add ginger"');
  git("checkout dev");
  git("checkout -b feature/elaichi");
  spice("elaichi");
  git('commit -am "Add elaichi"');

  git("checkout feature/ginger");
  await pullRequest("feature/ginger", "dev");

  git("checkout feature/elaichi");
  console.log("\nMerging dev into elaichi. A CONFLICT message is expected here.");
  works("merge origin/dev");
  if (process.platform === "win32") exec('notepad "' + RECIPE + '"');
  do {
    await ask("In " + RECIPE + ": screenshot the markers, replace the whole marked block with\n    Spice: ginger and elaichi\nand save.");
  } while (/^(<<<<<<<|=======|>>>>>>>)/m.test(fs.readFileSync(RECIPE, "utf8")));
  git("add " + RECIPE);
  git('commit -m "Resolve conflict: keep ginger and elaichi"');
  await pullRequest("feature/elaichi", "dev");

  await pullRequest("dev", "main");
  git('tag -a v1.0 -m "Chai v1.0"');
  git("push origin v1.0");
  git("log --oneline --graph -12");
  console.log("\nTask 4 is done. Screenshot this history.");
}

main().catch((e) => { console.error("\nStopped: " + e.message); process.exitCode = 1; }).finally(() => rl.close());
