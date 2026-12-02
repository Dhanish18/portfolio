import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

export async function GET() {
  const resumeDirectory = path.join(process.cwd(), "resume");

  try {
    const resumeFiles = (await readdir(resumeDirectory)).filter((fileName) =>
      fileName.toLowerCase().endsWith(".pdf"),
    );
    const resumeFile =
      resumeFiles.find((fileName) => fileName.toLowerCase() === "resume.pdf") ??
      resumeFiles.sort((a, b) => a.localeCompare(b))[0];

    if (!resumeFile) {
      return new Response(
        "Resume not found. Add a PDF to the project's resume folder.",
        { status: 404 },
      );
    }

    const resumePath = path.join(resumeDirectory, resumeFile);
    const file = await readFile(resumePath);
    const body = new ArrayBuffer(file.byteLength);
    new Uint8Array(body).set(file);

    return new Response(body, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Dhanish-Marudhu-Resume.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return new Response(
        "Resume folder not found. Add a PDF to the project's resume folder.",
        { status: 404 },
      );
    }

    throw error;
  }
}
