export interface UploadFile {
  name: string;
  sizeBytes: number;
  mimeType: string;
}

export type UploadCheck =
  | { ok: true; extension: string }
  | { ok: false; errors: string[] };

const MIB = 1024 * 1024;

const ALLOWED = new Map<string, string>([
  ["pdf", "application/pdf"],
  ["jpg", "image/jpeg"],
  ["jpeg", "image/jpeg"],
  ["png", "image/png"],
  ["heic", "image/heic"],
  ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  ["txt", "text/plain"],
  ["csv", "text/csv"],
]);
const SMALL_TYPES = new Set(["txt", "csv"]);

const RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;
const FORBIDDEN = /[/\\:*?"<>|\u0000-\u001f]/;

export function validateUpload(file: UploadFile): UploadCheck {
  const errors = new Set<string>();
  const name = file.name;
  let extension: string | null = null;

  if (name === "") {
    errors.add("EMPTY_NAME");
  } else {
    if (Array.from(name).length > 120) errors.add("NAME_TOO_LONG");
    if (FORBIDDEN.test(name)) errors.add("INVALID_CHARACTERS");
    if (name.startsWith(".")) errors.add("HIDDEN_FILE");
    const dot = name.lastIndexOf(".");
    if (dot <= 0 || dot === name.length - 1) {
      errors.add("MISSING_EXTENSION");
    } else {
      const ext = name.slice(dot + 1).toLowerCase();
      const expected = ALLOWED.get(ext);
      if (expected === undefined) {
        errors.add("EXTENSION_NOT_ALLOWED");
      } else {
        extension = ext;
        const mime = file.mimeType.split(";")[0].trim().toLowerCase();
        if (mime !== expected) errors.add("MIME_MISMATCH");
      }
    }
    const base = dot >= 0 ? name.slice(0, dot) : name;
    if (RESERVED.test(base)) errors.add("RESERVED_NAME");
  }

  if (file.sizeBytes === 0) errors.add("EMPTY_FILE");
  const limit = extension !== null && SMALL_TYPES.has(extension) ? 5 * MIB : 25 * MIB;
  if (file.sizeBytes > limit) errors.add("FILE_TOO_LARGE");

  if (errors.size > 0 || extension === null) return { ok: false, errors: [...errors].sort() };
  return { ok: true, extension };
}
