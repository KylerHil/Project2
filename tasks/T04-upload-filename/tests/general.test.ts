import { test } from "node:test";
import assert from "node:assert/strict";
import { validateUpload } from "./solution.ts";
import type { UploadFile } from "./reference.ts";
// General tests never use a base name that is a reserved device name; that belongs to the key tests.
const MIB = 1024 * 1024;
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const file = (p: Partial<UploadFile>): UploadFile => ({ name: "lease-2024.pdf", sizeBytes: 48_213, mimeType: "application/pdf", ...p });
const errors = (p: Partial<UploadFile>) => {
  const r = validateUpload(file(p));
  return r.ok ? [] : r.errors;
};

test("a valid upload returns its lowercased extension", () => {
  assert.deepEqual(validateUpload(file({})), { ok: true, extension: "pdf" });
  assert.deepEqual(validateUpload(file({ name: "Photo ID.JPG", mimeType: "image/jpeg" })), { ok: true, extension: "jpg" });
  assert.deepEqual(validateUpload(file({ name: "rent.ledger.v2.xlsx", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })), { ok: true, extension: "xlsx" });
});
test("an empty name skips the other name checks", () => {
  assert.deepEqual(validateUpload(file({ name: "" })), { ok: false, errors: ["EMPTY_NAME"] });
});
test("names longer than 120 characters are rejected", () => {
  assert.deepEqual(errors({ name: "a".repeat(116) + ".pdf" }), []);
  assert.deepEqual(errors({ name: "a".repeat(117) + ".pdf" }), ["NAME_TOO_LONG"]);
});
test("forbidden characters are rejected", () => {
  assert.deepEqual(errors({ name: "lease/2024.pdf" }), ["INVALID_CHARACTERS"]);
  assert.deepEqual(errors({ name: "what?.pdf" }), ["INVALID_CHARACTERS"]);
  assert.deepEqual(errors({ name: "tab\there.pdf" }), ["INVALID_CHARACTERS"]);
  assert.deepEqual(errors({ name: "Unit 4B (signed) & final.pdf" }), []);
});
test("names starting with a period are hidden files", () => {
  assert.deepEqual(errors({ name: ".lease.pdf" }), ["HIDDEN_FILE"]);
  assert.deepEqual(errors({ name: ".pdf" }), ["HIDDEN_FILE", "MISSING_EXTENSION"]);
});
test("missing or disallowed extensions", () => {
  assert.deepEqual(errors({ name: "lease" }), ["MISSING_EXTENSION"]);
  assert.deepEqual(errors({ name: "lease." }), ["MISSING_EXTENSION"]);
  assert.deepEqual(errors({ name: "setup.exe" }), ["EXTENSION_NOT_ALLOWED"]);
  assert.deepEqual(errors({ name: "lease.pdf.zip", mimeType: "application/zip" }), ["EXTENSION_NOT_ALLOWED"]);
});
test("the MIME type must match the extension", () => {
  assert.deepEqual(errors({ name: "lease.pdf", mimeType: "image/png" }), ["MIME_MISMATCH"]);
  assert.deepEqual(errors({ name: "lease.pdf", mimeType: "Application/PDF" }), []);
  assert.deepEqual(errors({ name: "notes.txt", mimeType: "text/plain; charset=utf-8" }), []);
  assert.deepEqual(errors({ name: "scan.jpeg", mimeType: "image/jpeg" }), []);
  assert.deepEqual(errors({ name: "letter.docx", mimeType: DOCX }), []);
  assert.deepEqual(errors({ name: "letter.docx", mimeType: "" }), ["MIME_MISMATCH"]);
});
test("empty files and size limits", () => {
  assert.deepEqual(errors({ sizeBytes: 0 }), ["EMPTY_FILE"]);
  assert.deepEqual(errors({ sizeBytes: 25 * MIB }), []);
  assert.deepEqual(errors({ sizeBytes: 25 * MIB + 1 }), ["FILE_TOO_LARGE"]);
});
test("text and CSV files have a smaller limit", () => {
  assert.deepEqual(errors({ name: "payments.csv", mimeType: "text/csv", sizeBytes: 5 * MIB }), []);
  assert.deepEqual(errors({ name: "payments.csv", mimeType: "text/csv", sizeBytes: 5 * MIB + 1 }), ["FILE_TOO_LARGE"]);
  assert.deepEqual(errors({ name: "payments.exe", mimeType: "text/csv", sizeBytes: 6 * MIB }), ["EXTENSION_NOT_ALLOWED"]);
});
test("all errors are reported once each, in alphabetical order", () => {
  assert.deepEqual(validateUpload(file({ name: "", sizeBytes: 0 })), { ok: false, errors: ["EMPTY_FILE", "EMPTY_NAME"] });
  assert.deepEqual(errors({ name: `.${"b".repeat(125)}?`, sizeBytes: 30 * MIB }), [
    "FILE_TOO_LARGE",
    "HIDDEN_FILE",
    "INVALID_CHARACTERS",
    "MISSING_EXTENSION",
    "NAME_TOO_LONG",
  ]);
});
test("the input is not modified", () => {
  const input = Object.freeze(file({ name: "Lease.PDF" }));
  assert.deepEqual(validateUpload(input), { ok: true, extension: "pdf" });
  assert.equal(input.name, "Lease.PDF");
});
