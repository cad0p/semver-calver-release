// The release notes are the package's commits: git-cliff is given
// --include-path <package-dir>/** (README, "monorepo"). release/action.yml builds
// that argument in a shell, so the glob is the shell's if it is left unquoted and
// expanded again when $SCOPE is spelled without quotes. Measured on b64a0102: the
// shell expanded it against the checkout and git-cliff answered
// "error: unexpected argument 'packages/member-frame/README.md' found", which
// failed every package leg of pi-config's first trusted-publishing run
// (cad0p/pi-config#169, run 51151622875).
//
// The step's own shell is what is tested: the run block is lifted out of
// release/action.yml, the GitHub expressions are filled in the way the runner
// fills them, and git-cliff is a stub that records the argv it was handed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdirSync, chmodSync, mkdtempSync, cpSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

// The run block of the step named "Generate release notes", GitHub expressions
// filled in, scratch paths moved out of /tmp so a test run leaves nothing behind.
function notesScript({ version, dir, template, lastTag, actionPath, scratch }) {
  const lines = readFileSync(path.join(root, "release/action.yml"), "utf8").split("\n");
  const stepAt = lines.findIndex((line) => line.trim() === "- name: Generate release notes");
  assert.ok(stepAt >= 0, "release/action.yml has no step named 'Generate release notes'");
  const runAt = lines.findIndex((line, i) => i > stepAt && /^\s+run: \|\s*$/.test(line));
  assert.ok(runAt > stepAt, "that step has no 'run: |' block");
  const indent = lines[runAt].match(/^\s*/)[0].length + 2;
  const body = [];
  for (let i = runAt + 1; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim() !== "" && line.match(/^\s*/)[0].length < indent) break;
    body.push(line.slice(indent));
  }
  const values = {
    "steps.version.outputs.version": version,
    "inputs.package-dir": dir,
    "inputs.tag-template": template,
    "steps.changes.outputs.last_tag": lastTag,
    "github.repository": "cad0p/example",
    "github.action_path": actionPath,
  };
  return body
    .join("\n")
    .replace(/\$\{\{\s*([^}]+?)\s*\}\}/g, (whole, expression) => {
      const key = expression.trim();
      if (!(key in values)) throw new Error("the test fills no value for " + whole);
      return values[key];
    })
    .replaceAll("/tmp/", scratch + "/");
}

// A checkout with files inside the package directory, so an unquoted glob has
// something to expand into — the condition the bug needs.
function sandbox({ files = ["packages/x/README.md", "packages/x/LICENSE", "packages/x/deep/nested/file.js", "packages/y/README.md"] } = {}) {
  const scratch = mkdtempSync(path.join(tmpdir(), "scope-"));
  const work = path.join(scratch, "repo");
  for (const file of files) {
    mkdirSync(path.dirname(path.join(work, file)), { recursive: true });
    writeFileSync(path.join(work, file), "x\n");
  }
  const actionPath = path.join(scratch, "action");
  mkdirSync(actionPath, { recursive: true });
  cpSync(path.join(root, "release/cliff.toml"), path.join(actionPath, "cliff.toml"));
  const argvFile = path.join(scratch, "argv.txt");
  const bin = path.join(scratch, "bin");
  mkdirSync(bin, { recursive: true });
  writeFileSync(
    path.join(bin, "git-cliff"),
    [
      "#!/usr/bin/env bash",
      ": > " + JSON.stringify(argvFile),
      'for argument in "$@"; do printf "%s\\n" "$argument" >> ' + JSON.stringify(argvFile) + "; done",
      'while [ $# -gt 0 ]; do if [ "$1" = "--output" ]; then printf "stub notes\\n" > "$2"; fi; shift; done',
      "",
    ].join("\n"),
  );
  chmodSync(path.join(bin, "git-cliff"), 0o755);
  return { scratch, work, actionPath, bin, argvFile };
}

function runNotes({ dir, files, template = "x@{version}" } = {}) {
  const box = sandbox({ files });
  try {
    const script = notesScript({
      version: "1.2.8-20261222.0",
      dir,
      template,
      lastTag: "v0.0.1",
      actionPath: box.actionPath,
      scratch: box.scratch,
    });
    writeFileSync(path.join(box.scratch, "step.sh"), script);
    execFileSync("bash", [path.join(box.scratch, "step.sh")], {
      cwd: box.work,
      env: { ...process.env, PATH: box.bin + ":" + process.env.PATH },
      stdio: "pipe",
    });
    return {
      argv: readFileSync(box.argvFile, "utf8").trim().split("\n"),
      config: box.scratch + "/cliff.toml",
      notes: box.scratch + "/notes.md",
    };
  } finally {
    rmSync(box.scratch, { recursive: true, force: true });
  }
}

test("a package's notes get ONE --include-path, and the glob reaches git-cliff unexpanded", () => {
  const { argv, config, notes } = runNotes({ dir: "packages/x" });
  assert.deepEqual(argv, [
    "--config",
    config,
    "--include-path",
    "packages/x/**",
    "v0.0.1..HEAD",
    "--strip",
    "header",
    "--output",
    notes,
  ]);
});

test("the same answer with no last tag: the filter is not tied to the range", () => {
  const box = sandbox();
  try {
    const script = notesScript({
      version: "1.2.8-20261222.0",
      dir: "packages/x",
      template: "x@{version}",
      lastTag: "",
      actionPath: box.actionPath,
      scratch: box.scratch,
    });
    writeFileSync(path.join(box.scratch, "step.sh"), script);
    execFileSync("bash", [path.join(box.scratch, "step.sh")], {
      cwd: box.work,
      env: { ...process.env, PATH: box.bin + ":" + process.env.PATH },
      stdio: "pipe",
    });
    assert.deepEqual(readFileSync(box.argvFile, "utf8").trim().split("\n"), [
      "--config",
      box.scratch + "/cliff.toml",
      "--include-path",
      "packages/x/**",
      "--strip",
      "header",
      "--output",
      box.scratch + "/notes.md",
    ]);
  } finally {
    rmSync(box.scratch, { recursive: true, force: true });
  }
});

test("a single-package repository is untouched: no --include-path at all", () => {
  const { argv } = runNotes({ dir: ".", files: ["README.md", "index.js"] });
  assert.deepEqual(argv, [
    "--config",
    argv[1],
    "v0.0.1..HEAD",
    "--strip",
    "header",
    "--output",
    argv[6],
  ]);
  assert.ok(!argv.includes("--include-path"), "package-dir '.' must add no filter");
});
