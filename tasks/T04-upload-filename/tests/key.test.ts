import { test } from "node:test";
import assert from "node:assert/strict";
import { validateUpload } from "./solution.ts";
import type { UploadFile } from "./reference.ts";
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const file = (p: Partial<UploadFile>): UploadFile => ({ name: "lease.pdf", sizeBytes: 48_213, mimeType: "application/pdf", ...p });
const rejected = (errors: string[]) => ({ ok: false, errors });

test("a reserved base name is rejected", () => {
  assert.deepEqual(validateUpload(file({ name: "con.pdf" })), rejected(["RESERVED_NAME"]));
});
test("every reserved name is recognised, ignoring case", () => {
  assert.deepEqual(validateUpload(file({ name: "Aux.docx", mimeType: DOCX })), rejected(["RESERVED_NAME"]));
  assert.deepEqual(validateUpload(file({ name: "NUL.txt", mimeType: "text/plain" })), rejected(["RESERVED_NAME"]));
  assert.deepEqual(validateUpload(file({ name: "LPT3.txt", mimeType: "text/plain" })), rejected(["RESERVED_NAME"]));
  assert.deepEqual(validateUpload(file({ name: "com1.png", mimeType: "image/png" })), rejected(["RESERVED_NAME"]));
  assert.deepEqual(validateUpload(file({ name: "PRN.PDF" })), rejected(["RESERVED_NAME"]));
});
test("names that only resemble a reserved name are accepted", () => {
  assert.deepEqual(validateUpload(file({ name: "console.pdf" })), { ok: true, extension: "pdf" });
  assert.deepEqual(validateUpload(file({ name: "com10.pdf" })), { ok: true, extension: "pdf" });
  assert.deepEqual(validateUpload(file({ name: "my-con.pdf" })), { ok: true, extension: "pdf" });
});
test("a name without a period is its own base name", () => {
  assert.deepEqual(validateUpload(file({ name: "prn" })), rejected(["MISSING_EXTENSION", "RESERVED_NAME"]));
});
test("the reserved name error is reported alongside other errors", () => {
  assert.deepEqual(validateUpload(file({ name: "Con.exe" })), rejected(["EXTENSION_NOT_ALLOWED", "RESERVED_NAME"]));
  assert.deepEqual(validateUpload(file({ name: "aux.pdf", sizeBytes: 0 })), rejected(["EMPTY_FILE", "RESERVED_NAME"]));
});
