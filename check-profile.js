const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { main, resume, portfolio } = require("./public/resumeData.json");

function image(folder, file) {
  assert.equal(typeof file, "string");
  assert.equal(path.basename(file), file);
  const asset = path.join(__dirname, "public/images", folder, file);
  assert.ok(fs.existsSync(asset) && fs.statSync(asset).isFile(), file);
}

assert.ok(main.name.trim());
assert.ok(main.address && Array.isArray(main.social));
image("", main.image);
for (const field of ["education", "work", "skills"]) {
  assert.ok(Array.isArray(resume[field]), field);
}
assert.ok(Array.isArray(portfolio.projects));
for (const project of portfolio.projects) {
  assert.ok(project.title.trim());
  image("portfolio", project.image);
}
console.log("Checked profile and %d project images.", portfolio.projects.length);
