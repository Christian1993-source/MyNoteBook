const path = require("path");
const { randomUUID } = require("crypto");
const express = require("express");
const dotenv = require("dotenv");
const PDFDocument = require("pdfkit");
const { createClient } = require("@supabase/supabase-js");

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const SUPABASE_TABLE = process.env.SUPABASE_TABLE || "school_notebooks";

const TRANSLATIONS = {
  es: {
    documentTitle: "MY NOTEBOOK",
    alerts: {
      titleRequired: "El título del escrito es obligatorio.",
      studentRequired: "El nombre del estudiante es obligatorio.",
      dateRequired: "La fecha es obligatoria.",
      writingRequired: "Debes escribir contenido antes de descargar el documento final."
    },
    sections: {
      essayIntroduction: "Introducción",
      essayBody1: "Párrafo de desarrollo 1",
      essayBody2: "Párrafo de desarrollo 2",
      essayBody3: "Párrafo de desarrollo 3",
      essayConclusion: "Conclusión",
      paragraphTopicSentence: "Topic Sentence",
      paragraphSupportingSentences: "Supporting Sentences",
      paragraphConcludingSentence: "Concluding Sentence"
    },
    infoTable: {
      student: "ESTUDIANTE",
      teacher: "MAESTRO",
      course: "CURSO",
      date: "FECHA",
      topic: "TEMA",
      timeSpent: "TIEMPO INVERTIDO"
    },
    notSpecified: "No especificado",
    noSections: "No hay secciones con contenido."
  },
  en: {
    documentTitle: "MY NOTEBOOK",
    alerts: {
      titleRequired: "Title of Writing is required.",
      studentRequired: "Student Name is required.",
      dateRequired: "Date is required.",
      writingRequired: "At least one writing section must contain content."
    },
    sections: {
      essayIntroduction: "Introduction",
      essayBody1: "Body Paragraph 1",
      essayBody2: "Body Paragraph 2",
      essayBody3: "Body Paragraph 3",
      essayConclusion: "Conclusion",
      paragraphTopicSentence: "Topic Sentence",
      paragraphSupportingSentences: "Supporting Sentences",
      paragraphConcludingSentence: "Concluding Sentence"
    },
    infoTable: {
      student: "STUDENT",
      teacher: "TEACHER",
      course: "COURSE",
      date: "DATE",
      topic: "TOPIC",
      timeSpent: "TIME SPENT"
    },
    notSpecified: "Not specified",
    noSections: "No sections with content."
  }
};

const MODE_CONFIGS = {
  essay: {
    sections: [
      { key: "essayIntroduction", labelKey: "essayIntroduction" },
      { key: "essayBody1", labelKey: "essayBody1" },
      { key: "essayBody2", labelKey: "essayBody2" },
      { key: "essayBody3", labelKey: "essayBody3" },
      { key: "essayConclusion", labelKey: "essayConclusion" }
    ]
  },
  paragraph: {
    sections: [
      { key: "paragraphTopicSentence", labelKey: "paragraphTopicSentence" },
      { key: "paragraphSupportingSentences", labelKey: "paragraphSupportingSentences" },
      { key: "paragraphConcludingSentence", labelKey: "paragraphConcludingSentence" }
    ]
  }
};

const ALL_SECTION_KEYS = Object.values(MODE_CONFIGS).flatMap((modeConfig) => modeConfig.sections.map((section) => section.key));

function getModeSectionKeys(mode) {
  return MODE_CONFIGS[mode].sections.map((section) => section.key);
}

function createDefaultActiveSections() {
  return {
    essay: getModeSectionKeys("essay"),
    paragraph: getModeSectionKeys("paragraph")
  };
}

function normalizeActiveSections(rawActiveSections) {
  const defaults = createDefaultActiveSections();
  const source = rawActiveSections && typeof rawActiveSections === "object" ? rawActiveSections : {};

  return {
    essay: Array.isArray(source.essay) ? defaults.essay.filter((key) => source.essay.includes(key)) : defaults.essay.slice(),
    paragraph: Array.isArray(source.paragraph)
      ? defaults.paragraph.filter((key) => source.paragraph.includes(key))
      : defaults.paragraph.slice()
  };
}

const supabase =
  process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
    : null;

const memoryStore = new Map();

app.use(express.json({ limit: "4mb" }));
app.use(express.static(__dirname));

function cleanString(value) {
  return typeof value === "string" ? value.trim() : "";
}

function cleanNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeLanguage(value) {
  return value === "en" ? "en" : "es";
}

function normalizeMode(value) {
  return value === "paragraph" ? "paragraph" : "essay";
}

function getCopy(language = "es") {
  return TRANSLATIONS[normalizeLanguage(language)];
}

function sanitizeSections(rawSections) {
  const sections = {};
  ALL_SECTION_KEYS.forEach((key) => {
    sections[key] = cleanString(rawSections?.[key]);
  });
  return sections;
}

function sanitizeReport(rawReport) {
  const report = rawReport && typeof rawReport === "object" ? rawReport : {};

  return {
    id: cleanString(report.id) || randomUUID(),
    teacherEmail: cleanString(report.teacherEmail),
    title: cleanString(report.title),
    course: cleanString(report.course),
    teacher: cleanString(report.teacher),
    studentName: cleanString(report.studentName),
    gradeSection: cleanString(report.gradeSection),
    date: cleanString(report.date),
    topic: cleanString(report.topic),
    language: normalizeLanguage(report.language),
    mode: normalizeMode(report.mode),
    activeSections: normalizeActiveSections(report.activeSections),
    startedAt: cleanNumber(report.startedAt),
    timeSpentSeconds: cleanNumber(report.timeSpentSeconds),
    status: report.status === "Submitted" ? "Submitted" : "Draft",
    sections: sanitizeSections(report.sections),
    updatedAt: cleanString(report.updatedAt),
    submittedAt: cleanString(report.submittedAt)
  };
}

function normalizeStoredRow(row) {
  const payload = row?.payload && typeof row.payload === "object" ? row.payload : {};

  return sanitizeReport({
    ...payload,
    id: row?.id || payload.id,
    teacherEmail: row?.teacher_email || payload.teacherEmail,
    title: row?.title || payload.title,
    studentName: row?.student_name || payload.studentName,
    course: row?.course_name || payload.course,
    mode: row?.notebook_mode || payload.mode,
    date: row?.writing_date || payload.date,
    status: row?.status || payload.status,
    updatedAt: row?.updated_at || payload.updatedAt,
    submittedAt: row?.submitted_at || payload.submittedAt
  });
}

function buildPrintableSections(report) {
  const copy = getCopy(report.language);
  const mode = normalizeMode(report.mode);
  const modeConfig = MODE_CONFIGS[mode];
  const activeSections = normalizeActiveSections(report.activeSections)[mode];

  return modeConfig.sections
    .filter((section) => activeSections.includes(section.key))
    .map((section) => ({
      label: copy.sections[section.labelKey],
      value: cleanString(report.sections?.[section.key])
    }))
    .filter((section) => section.value.length > 0);
}

function formatDuration(secondsInput) {
  const safeSeconds = Math.max(0, Math.round(cleanNumber(secondsInput)));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}

async function getReportById(reportId) {
  const id = cleanString(reportId);
  if (!id) {
    return null;
  }

  if (supabase) {
    const { data, error } = await supabase.from(SUPABASE_TABLE).select("*").eq("id", id).maybeSingle();
    if (error) {
      throw error;
    }
    return data ? normalizeStoredRow(data) : null;
  }

  return memoryStore.get(id) || null;
}

async function saveReport(report, targetStatus) {
  const status = targetStatus === "Submitted" ? "Submitted" : "Draft";
  const now = new Date().toISOString();
  const sanitized = sanitizeReport(report);
  const saved = {
    ...sanitized,
    status,
    updatedAt: now,
    submittedAt: status === "Submitted" ? now : sanitized.submittedAt || ""
  };

  if (supabase) {
    const row = {
      id: saved.id,
      teacher_email: saved.teacherEmail || null,
      title: saved.title,
      student_name: saved.studentName,
      course_name: saved.course || null,
      notebook_mode: saved.mode,
      writing_date: saved.date,
      status: saved.status,
      payload: saved,
      updated_at: saved.updatedAt,
      submitted_at: saved.submittedAt || null
    };

    const { error } = await supabase.from(SUPABASE_TABLE).upsert(row, { onConflict: "id" });
    if (error) {
      throw error;
    }
  } else {
    memoryStore.set(saved.id, saved);
  }

  return saved;
}

function drawSection(doc, number, label, value) {
  const pageBottom = doc.page.height - doc.page.margins.bottom;
  const availableWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const headingText = `${number}. ${label}`;
  const headingHeight = doc.font("Times-Bold").fontSize(13).heightOfString(headingText, { width: availableWidth });
  const bodyHeight = doc.font("Times-Roman").fontSize(12).heightOfString(value, { width: availableWidth, align: "justify", lineGap: 4 });
  const minKeepTogetherHeight = headingHeight + Math.min(bodyHeight, 72) + 20;

  if (doc.y + minKeepTogetherHeight > pageBottom) {
    doc.addPage();
  }

  doc.font("Times-Bold").fontSize(13).fillColor("#1e355b").text(`${number}. ${label}`);
  doc.moveDown(0.25);
  doc.font("Times-Roman").fontSize(12).fillColor("#111111").text(value, { align: "justify", lineGap: 4 });
  doc.moveDown(0.7);
}

function drawInfoTable(doc, report) {
  const copy = getCopy(report.language);
  const labels = copy.infoTable;
  const left = doc.page.margins.left;
  const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const innerPadding = 18;
  const columnGap = 16;
  const topInset = 22;
  const rows = [
    [
      { label: labels.student, value: report.studentName || copy.notSpecified },
      { label: labels.teacher, value: report.teacher || copy.notSpecified }
    ],
    [
      { label: labels.course, value: report.course || copy.notSpecified },
      { label: labels.date, value: report.date || copy.notSpecified }
    ],
    [{ label: labels.topic, value: report.topic || copy.notSpecified, full: true }],
    [{ label: labels.timeSpent, value: formatDuration(report.timeSpentSeconds), full: true }]
  ];

  const measureBlock = (block, blockWidth) => {
    const labelHeight = doc.font("Times-Bold").fontSize(8.5).heightOfString(String(block.label || ""), { width: blockWidth });
    const upperLabel = String(block.label || "").toUpperCase();
    const valueSize = upperLabel === String(labels.timeSpent || "").toUpperCase() ? 14 : block.full ? 13.5 : 16;
    const valueHeight = doc.font("Times-Bold").fontSize(valueSize).heightOfString(String(block.value || ""), { width: blockWidth });
    return { valueSize, height: labelHeight + valueHeight + 26 };
  };

  const layouts = rows.map((row) => {
    if (row[0].full) {
      const blockWidth = width - innerPadding * 2;
      const block = measureBlock(row[0], blockWidth);
      return { type: "full", height: block.height, widths: [blockWidth], blocks: [block] };
    }

    const blockWidth = (width - innerPadding * 2 - columnGap) / 2;
    const leftBlock = measureBlock(row[0], blockWidth);
    const rightBlock = measureBlock(row[1], blockWidth);
    return { type: "split", height: Math.max(leftBlock.height, rightBlock.height), widths: [blockWidth, blockWidth], blocks: [leftBlock, rightBlock] };
  });

  const tableHeight = topInset + layouts.reduce((sum, row) => sum + row.height, 0) + 16;
  const top = doc.y;

  doc.save();
  doc.roundedRect(left, top, width, tableHeight, 12).fillAndStroke("#fcf9f3", "#bc9e76");
  doc.roundedRect(left + innerPadding, top + 14, width - innerPadding * 2, 3, 2, 2).fill("#c9a567");

  let rowTop = top + topInset;
  rows.forEach((row, rowIndex) => {
    const layout = layouts[rowIndex];

    if (rowIndex === 2) {
      doc.roundedRect(left + 8, rowTop + 4, width - 16, layout.height - 2, 8).fill("#f7f0e3");
    }

    if (rowIndex === 3) {
      doc.roundedRect(left + 8, rowTop + 4, width - 16, layout.height - 6, 8).fill("#faf5ed");
    }

    if (rowIndex > 0) {
      doc.moveTo(left + 1, rowTop).lineTo(left + width - 1, rowTop).lineWidth(0.6).strokeColor("#d6c7ac").stroke();
    }

    if (layout.type === "split") {
      const dividerX = left + innerPadding + layout.widths[0] + columnGap / 2;
      doc.moveTo(dividerX, rowTop + 7).lineTo(dividerX, rowTop + layout.height - 7).lineWidth(0.6).strokeColor("#d6c7ac").stroke();
    }

    let blockX = left + innerPadding;
    row.forEach((block, blockIndex) => {
      const blockWidth = layout.widths[blockIndex] || layout.widths[0];
      const measuredBlock = layout.blocks[blockIndex] || layout.blocks[0];
      doc.font("Times-Bold").fontSize(8.5).fillColor("#916630").text(String(block.label || ""), blockX, rowTop + 12, {
        width: blockWidth
      });
      doc.font("Times-Bold").fontSize(measuredBlock.valueSize).fillColor("#18263d").text(String(block.value || ""), blockX, rowTop + 30, {
        width: blockWidth
      });
      blockX += blockWidth + columnGap;
    });

    rowTop += layout.height;
  });

  doc.restore();
  doc.y = top + tableHeight + 18;
}

function generatePdf(report) {
  return new Promise((resolve, reject) => {
    const copy = getCopy(report.language);
    const doc = new PDFDocument({
      size: "LETTER",
      margins: { top: 72, right: 72, bottom: 72, left: 72 }
    });
    const chunks = [];

    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    doc.font("Times-Bold").fontSize(20).fillColor("#1f355a").text(report.title || copy.documentTitle, { align: "center" });
    doc.moveDown(0.45);
    drawInfoTable(doc, report);

    const printableSections = buildPrintableSections(report);
    if (printableSections.length === 0) {
      doc.font("Times-Italic").fontSize(12).fillColor("#444444").text(copy.noSections);
    } else {
      printableSections.forEach((section, index) => {
        drawSection(doc, index + 1, section.label, section.value);
      });
    }

    doc.end();
  });
}

function validateSubmitFields(report) {
  const copy = getCopy(report.language);

  if (!report.title) {
    return copy.alerts.titleRequired;
  }
  if (!report.studentName) {
    return copy.alerts.studentRequired;
  }
  if (!report.date) {
    return copy.alerts.dateRequired;
  }
  if (buildPrintableSections(report).length === 0) {
    return copy.alerts.writingRequired;
  }
  return "";
}

function safeFileName(value) {
  const cleaned = cleanString(value)
    .replace(/[^a-zA-Z0-9-_ ]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

  return cleaned || "school-writing-notebook";
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, database: supabase ? "supabase" : "memory" });
});

app.get("/api/report/:id", async (req, res) => {
  try {
    const report = await getReportById(req.params.id);
    if (!report) {
      return res.status(404).json({ error: "Notebook not found." });
    }
    return res.json({ report });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to load notebook." });
  }
});

app.post("/api/draft", async (req, res) => {
  try {
    const report = sanitizeReport(req.body?.report);
    const existing = await getReportById(report.id);
    if (existing?.status === "Submitted") {
      return res.status(409).json({ error: "Notebook already submitted and locked." });
    }

    const saved = await saveReport(report, "Draft");
    return res.json({
      ok: true,
      reportId: saved.id,
      status: saved.status,
      updatedAt: saved.updatedAt
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to save draft." });
  }
});

app.post("/api/submit", async (req, res) => {
  try {
    const report = sanitizeReport(req.body?.report);
    const validationMessage = validateSubmitFields(report);
    if (validationMessage) {
      return res.status(400).json({ error: validationMessage });
    }

    const existing = await getReportById(report.id);
    if (existing?.status === "Submitted") {
      return res.status(409).json({ error: "Notebook already submitted and locked." });
    }

    const finalReport = { ...report, status: "Submitted" };
    const pdfBuffer = await generatePdf(finalReport);
    await saveReport(finalReport, "Submitted");

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${safeFileName(finalReport.title)}.pdf"`);
    return res.send(pdfBuffer);
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to submit notebook." });
  }
});

app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "Not found." });
  }
  return res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  process.stdout.write(`School Writing Notebook server running on http://localhost:${PORT}\n`);
});
