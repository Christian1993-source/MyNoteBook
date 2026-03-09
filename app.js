const STORAGE_KEY = "schoolWritingNotebook.draft";
const NOTEBOOK_ID_KEY = "schoolWritingNotebook.notebookId";
const NOTEBOOK_STARTED_AT_KEY = "schoolWritingNotebook.startedAt";
const NOTEBOOK_LANGUAGE_KEY = "schoolWritingNotebook.language";

const TRANSLATIONS = {
  es: {
    documentTitle: "MY NOTEBOOK",
    heroSubtitle:
      "Plataforma digital de escritura académica para el trabajo en el salón de clases. El estudiante redacta su producción escrita, descarga el documento en PDF y lo entrega según las instrucciones del docente.",
    authorEyebrow: "Creado por",
    authorDescription:
      "Libreta académica con identidad propia para redactar ensayos y párrafos con un formato limpio, profesional y listo para descargar.",
    authorLink: "Ver perfil en LinkedIn",
    instructionsTitle: "Plataforma de escritura académica",
    instructionsItems: [
      "Esta plataforma está diseñada para la redacción de ensayos y párrafos dentro del salón de clases.",
      "Permite completar la información académica del estudiante, desarrollar el escrito y descargar el trabajo final en formato PDF.",
      "Una vez finalizado, el estudiante debe subir el PDF a la plataforma correspondiente o enviarlo al correo electrónico indicado por el docente.",
      "Toda la producción escrita debe realizarse directamente en esta libreta digital."
    ],
    removeSection: "Quitar parte",
    addSection: "Añadir parte",
    outlineTitle: "Estructura de la libreta",
    studentInfoTitle: "Información del estudiante",
    studentInfoOutline: "Información del estudiante",
    titleLabel: "Título del escrito *",
    courseLabel: "Curso",
    teacherLabel: "Maestro",
    dateLabel: "Fecha *",
    studentNameLabel: "Nombre del estudiante *",
    languageLabel: "Idioma de la aplicación",
    writingModeLabel: "Formato de escritura",
    gradeSectionLabel: "Grado / Sección",
    topicLabel: "Tema",
    coursePlaceholder: "",
    topicPlaceholder: "¿Sobre qué va a escribir el estudiante?",
    languageOptions: { es: "Español", en: "English" },
    modeNames: { essay: "Ensayo", paragraph: "Párrafo" },
    modeDescriptions: {
      essay:
        "El modo ensayo organiza la redacción en cinco partes: introducción, tres párrafos de desarrollo y conclusión.",
      paragraph:
        "El modo párrafo organiza la redacción en tres partes: idea principal, desarrollo de apoyo y cierre."
    },
    modeDownload: { essay: "Descargar ensayo final", paragraph: "Descargar párrafo final" },
    sections: {
      essayIntroduction: "I. Introducción",
      essayBody1: "II. Párrafo de desarrollo 1",
      essayBody2: "III. Párrafo de desarrollo 2",
      essayBody3: "IV. Párrafo de desarrollo 3",
      essayConclusion: "V. Conclusión",
      paragraphTopicSentence: "I. Topic Sentence",
      paragraphSupportingSentences: "II. Supporting Sentences",
      paragraphConcludingSentence: "III. Concluding Sentence"
    },
    buttons: {
      reset: "Borrar todo",
      loadExample: "Cargar ejemplo",
      saveDraft: "Guardar borrador",
      loadSavedDraft: "Cargar borrador guardado",
      downloadFinal: "Descargar documento final"
    },
    infoTable: {
      student: "Estudiante",
      teacher: "Maestro",
      course: "Curso",
      date: "Fecha",
      topic: "Tema",
      timeSpent: "Tiempo invertido"
    },
    notSpecified: "No especificado",
    messages: {
      noLocalDraft: "No hay un borrador local en este navegador.",
      localDraftLoaded: "Borrador local cargado a las {time}.",
      draftSavedLocal: "Borrador guardado localmente a las {time}.",
      savingDraft: "Guardando borrador...",
      draftSaved: "Borrador guardado a las {time}.",
      preparingFinal: "Preparando documento final...",
      finalDownloaded: "Documento final descargado. La edición está bloqueada.",
      resetDone: "Libreta reiniciada. Puedes comenzar un nuevo borrador.",
      exampleLoaded: "Ejemplo de {mode} cargado.",
      cloudUnavailable: "El servidor de borradores no está disponible en este equipo. Se guardó localmente en este navegador.",
      unknownError: "Ocurrió un error inesperado."
    },
    alerts: {
      titleRequired: "El título del escrito es obligatorio.",
      studentRequired: "El nombre del estudiante es obligatorio.",
      dateRequired: "La fecha es obligatoria.",
      writingRequired: "Debes escribir contenido antes de descargar el documento final.",
      resetConfirm: "¿Deseas borrar todos los campos y comenzar una nueva libreta?",
      finalDownloaded: "El documento final se descargó correctamente.",
      copyPasteDisabled: "Copiar y pegar están desactivados. Escribe tu propio trabajo."
    },
    examples: {
      essay: {
        title: "La importancia del método científico en la vida escolar y en la formación del pensamiento crítico",
        course: "Ciencia",
        teacher: "Mr. Mercado",
        studentName: "Valeria R. Soto",
        gradeSection: "10-B",
        date: "2026-03-07",
        topic: "Por qué el método científico fortalece el aprendizaje, la investigación escolar y la toma de decisiones en el salón de clases",
        sections: {
          essayIntroduction:
            "El método científico es una herramienta esencial en la educación porque enseña al estudiante a observar fenómenos, formular preguntas relevantes y construir respuestas basadas en evidencia. En el salón de clases, esta forma de pensar no solo ayuda a comprender contenidos de ciencia, sino que también fortalece hábitos intelectuales como la curiosidad, la organización y el análisis. Cuando el estudiante aprende a seguir un proceso ordenado para investigar un problema, desarrolla una visión más rigurosa del conocimiento. Por ello, el método científico fortalece el aprendizaje, la investigación escolar y la toma de decisiones académicas.",
          essayBody1:
            "El primer argumento es que el método científico desarrolla el pensamiento crítico. Cada vez que el estudiante observa un fenómeno, plantea una hipótesis y compara resultados, se ve obligado a razonar con mayor precisión. Este proceso le enseña a distinguir entre opinión y evidencia, a cuestionar explicaciones débiles y a sostener sus conclusiones con datos concretos. En lugar de aceptar una respuesta de manera automática, el estudiante aprende a examinarla, verificarla y defenderla. Así, el pensamiento crítico deja de ser una idea abstracta y se convierte en una práctica constante dentro del aprendizaje escolar.",
          essayBody2:
            "El segundo argumento es que el método científico fortalece la resolución de problemas. En las actividades de laboratorio y en la investigación escolar, el estudiante identifica variables, prueba ideas, registra observaciones y corrige errores cuando los resultados no son los esperados. Esa dinámica le permite comprender que los problemas complejos no se resuelven con improvisación, sino con pasos organizados y análisis cuidadoso. Además, el error deja de verse como un fracaso y pasa a ser una oportunidad para revisar el procedimiento y mejorar la investigación. Esta capacidad de ajustar, comparar y volver a intentar resulta valiosa no solo en ciencia, sino en cualquier contexto académico.",
          essayBody3:
            "Además, el método científico conecta la teoría con la práctica. Muchos conceptos que pueden parecer lejanos en el libro cobran sentido cuando el estudiante los observa en una experiencia concreta, registra sus observaciones y extrae conclusiones. Por ejemplo, al estudiar cambios de estado, ecosistemas o reacciones químicas, el estudiante comprende mejor el contenido cuando puede experimentar, medir y comparar resultados reales. Esto hace que la ciencia se perciba como una disciplina viva y útil, vinculada con la salud, el ambiente, la tecnología y la vida diaria. De esta manera, el aprendizaje se vuelve más significativo y duradero.",
          essayConclusion:
            "Por estas razones, el método científico debe ocupar un lugar central en la enseñanza. Su valor no se limita a enseñar contenidos científicos, sino que también forma estudiantes más analíticos, curiosos y responsables en su manera de pensar. A través de este proceso, el estudiante aprende a investigar con orden, a justificar sus ideas y a comprender el mundo natural con mayor profundidad. En consecuencia, integrar el método científico en la vida escolar fortalece tanto el aprendizaje académico como la formación intelectual del estudiante."
        }
      },
      paragraph: {
        title: "La importancia del reciclaje en la conservación ambiental y el uso responsable de los recursos",
        course: "Ciencia",
        teacher: "Ms. Rivera",
        studentName: "Mateo L. Ortiz",
        gradeSection: "8-A",
        date: "2026-03-07",
        topic: "Cómo el reciclaje ayuda a proteger el ambiente y a reducir el desperdicio de materiales",
        sections: {
          paragraphTopicSentence:
            "El reciclaje es una práctica importante para la protección del ambiente porque reduce el desperdicio y promueve el uso responsable de los recursos naturales.",
          paragraphSupportingSentences:
            "Cuando las personas reciclan papel, plástico y metal, disminuye la cantidad de residuos que llega a los vertederos y se reduce la contaminación del suelo y del agua. Además, reciclar permite reutilizar materiales que de otro modo serían descartados, lo cual contribuye a ahorrar energía y a disminuir la extracción innecesaria de recursos naturales. En la escuela y en la comunidad, esta práctica también fomenta una mayor conciencia sobre el cuidado del planeta y la responsabilidad colectiva frente al ambiente.",
          paragraphConcludingSentence:
            "Por estas razones, el reciclaje contribuye de manera directa a la conservación del planeta y debe promoverse como un hábito cotidiano."
        }
      }
    }
  },
  en: {
    documentTitle: "MY NOTEBOOK",
    heroSubtitle:
      "A digital academic writing platform for classroom work. Students draft their writing, download the document as a PDF, and submit it according to the teacher's instructions.",
    authorEyebrow: "Created by",
    authorDescription:
      "A branded academic notebook for essays and paragraphs with a clean, professional format ready to download.",
    authorLink: "Visit LinkedIn",
    instructionsTitle: "Academic Writing Platform",
    instructionsItems: [
      "This platform is designed for essay and paragraph writing in the classroom.",
      "It allows students to complete their academic information, develop their writing, and download the final work as a PDF.",
      "Once finished, students must upload the PDF to the corresponding platform or send it to the email address provided by the teacher.",
      "All written production should be completed directly in this digital notebook."
    ],
    removeSection: "Remove section",
    addSection: "Add section",
    outlineTitle: "Notebook Outline",
    studentInfoTitle: "Student Information",
    studentInfoOutline: "Student Information",
    titleLabel: "Title of Writing *",
    courseLabel: "Course",
    teacherLabel: "Teacher",
    dateLabel: "Date *",
    studentNameLabel: "Student Name *",
    languageLabel: "App Language",
    writingModeLabel: "Writing Format",
    gradeSectionLabel: "Grade / Section",
    topicLabel: "Topic",
    coursePlaceholder: "",
    topicPlaceholder: "What is the student writing about?",
    languageOptions: { es: "Español", en: "English" },
    modeNames: { essay: "Essay", paragraph: "Paragraph" },
    modeDescriptions: {
      essay:
        "Essay mode organizes writing into five paragraphs: introduction, three body paragraphs, and conclusion.",
      paragraph:
        "Paragraph mode organizes writing into three parts: topic sentence, supporting sentences, and concluding sentence."
    },
    modeDownload: { essay: "Download Final Essay", paragraph: "Download Final Paragraph" },
    sections: {
      essayIntroduction: "I. Introduction",
      essayBody1: "II. Body Paragraph 1",
      essayBody2: "III. Body Paragraph 2",
      essayBody3: "IV. Body Paragraph 3",
      essayConclusion: "V. Conclusion",
      paragraphTopicSentence: "I. Topic Sentence",
      paragraphSupportingSentences: "II. Supporting Sentences",
      paragraphConcludingSentence: "III. Concluding Sentence"
    },
    buttons: {
      reset: "Reset All",
      loadExample: "Load Example",
      saveDraft: "Save Draft",
      loadSavedDraft: "Load Saved Draft",
      downloadFinal: "Download Final Document"
    },
    infoTable: {
      student: "Student",
      teacher: "Teacher",
      course: "Course",
      date: "Date",
      topic: "Topic",
      timeSpent: "Time Spent"
    },
    notSpecified: "Not specified",
    messages: {
      noLocalDraft: "No local draft found in this browser.",
      localDraftLoaded: "Local draft loaded at {time}.",
      draftSavedLocal: "Draft saved locally at {time}.",
      savingDraft: "Saving draft...",
      draftSaved: "Draft saved at {time}.",
      preparingFinal: "Preparing final document...",
      finalDownloaded: "Final document downloaded. Editing is now locked.",
      resetDone: "Notebook reset. You can start a new draft.",
      exampleLoaded: "{mode} example loaded.",
      cloudUnavailable: "Cloud draft server unavailable on this host. Saved locally in this browser.",
      unknownError: "An unexpected error occurred."
    },
    alerts: {
      titleRequired: "Title of Writing is required.",
      studentRequired: "Student Name is required.",
      dateRequired: "Date is required.",
      writingRequired: "At least one writing section must contain content before downloading the final document.",
      resetConfirm: "Reset all fields and start a new notebook?",
      finalDownloaded: "Final document downloaded successfully.",
      copyPasteDisabled: "Copy and paste are disabled. Please write your own work."
    },
    examples: {
      essay: {
        title: "The Importance of the Scientific Method in School Learning and in the Development of Critical Thinking",
        course: "Science",
        teacher: "Mr. Mercado",
        studentName: "Valeria R. Soto",
        gradeSection: "10-B",
        date: "2026-03-07",
        topic: "Why the scientific method strengthens learning, school research, and academic decision-making in the classroom",
        sections: {
          essayIntroduction:
            "The scientific method is an essential educational tool because it teaches students to observe phenomena, ask meaningful questions, and build answers based on evidence. In the classroom, this way of thinking does more than support science content; it also strengthens habits such as curiosity, organization, and analysis. When students learn to follow an orderly process to investigate a problem, they develop a more rigorous view of knowledge. For this reason, the scientific method strengthens learning, school research, and academic decision-making.",
          essayBody1:
            "The first argument is that the scientific method develops critical thinking. Whenever students observe a phenomenon, form a hypothesis, and compare results, they are required to reason with greater precision. This process teaches them to distinguish between opinion and evidence, question weak explanations, and support conclusions with concrete data. Instead of accepting an answer automatically, students learn to examine it, verify it, and defend it. In this way, critical thinking becomes a regular academic practice rather than an abstract idea.",
          essayBody2:
            "The second argument is that the scientific method strengthens problem-solving skills. In laboratory tasks and school investigations, students identify variables, test ideas, record observations, and correct mistakes when results do not match expectations. This dynamic helps them understand that complex problems are not solved through improvisation, but through organized steps and careful analysis. It also teaches them that error is not simply failure, but an opportunity to review a procedure and improve the investigation. This ability to revise, compare, and try again is valuable across the curriculum.",
          essayBody3:
            "In addition, the scientific method connects theory to practice. Many concepts that may seem distant in a textbook become meaningful when students observe them in an experiment, record their findings, and draw conclusions. For example, when students study changes of matter, ecosystems, or chemical reactions, they understand the content more deeply when they can measure and compare real results. This helps science feel like a living and useful discipline linked to health, the environment, technology, and everyday life. As a result, learning becomes more meaningful and lasting.",
          essayConclusion:
            "For these reasons, the scientific method should remain central in education. Its value goes beyond teaching science content because it also forms students who are more analytical, curious, and responsible in the way they think. Through this process, students learn to investigate with order, justify their ideas, and understand the natural world with greater depth. Consequently, integrating the scientific method into school life strengthens both academic learning and intellectual development."
        }
      },
      paragraph: {
        title: "The Importance of Recycling for Environmental Protection and Responsible Use of Resources",
        course: "Science",
        teacher: "Ms. Rivera",
        studentName: "Mateo L. Ortiz",
        gradeSection: "8-A",
        date: "2026-03-07",
        topic: "How recycling helps protect the environment and reduce material waste",
        sections: {
          paragraphTopicSentence:
            "Recycling is an important practice for protecting the environment because it reduces waste and encourages the responsible use of natural resources.",
          paragraphSupportingSentences:
            "When people recycle paper, plastic, and metal, they reduce the amount of waste sent to landfills and lessen pollution in soil and water. Recycling also makes it possible to reuse materials that would otherwise be discarded, which helps save energy and reduce the unnecessary extraction of natural resources. In schools and communities, this practice also promotes greater awareness about caring for the planet and understanding shared environmental responsibility.",
          paragraphConcludingSentence:
            "For these reasons, recycling makes a direct contribution to caring for the planet and should be encouraged as an everyday habit."
        }
      }
    }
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
const SELECTABLE_INPUT_TYPES = new Set(["text", "search", "url", "tel", "password", "email", "number", "date"]);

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

const state = {
  notebookId: localStorage.getItem(NOTEBOOK_ID_KEY) || generateId(),
  startedAt: Number(localStorage.getItem(NOTEBOOK_STARTED_AT_KEY) || 0),
  status: "Draft",
  language: normalizeLanguage(localStorage.getItem(NOTEBOOK_LANGUAGE_KEY) || "es"),
  mode: "essay",
  activeSections: createDefaultActiveSections(),
  remoteEnabled: true,
  isSaving: false,
  pendingSave: false,
  idleTimer: null,
  intervalTimer: null,
  restrictionAlertAt: 0
};

localStorage.setItem(NOTEBOOK_ID_KEY, state.notebookId);
localStorage.setItem(NOTEBOOK_STARTED_AT_KEY, String(state.startedAt));
localStorage.setItem(NOTEBOOK_LANGUAGE_KEY, state.language);

const elements = {
  title: document.getElementById("title"),
  course: document.getElementById("course"),
  teacher: document.getElementById("teacher"),
  studentName: document.getElementById("studentName"),
  languageSelect: document.getElementById("languageSelect"),
  writingModeSelect: document.getElementById("writingModeSelect"),
  gradeSection: document.getElementById("gradeSection"),
  date: document.getElementById("date"),
  topic: document.getElementById("topic"),
  heroSubtitle: document.getElementById("heroSubtitle"),
  authorEyebrow: document.getElementById("authorEyebrow"),
  authorDescription: document.getElementById("authorDescription"),
  authorLink: document.getElementById("authorLink"),
  instructionsTitle: document.getElementById("instructionsTitle"),
  instructionItem1: document.getElementById("instructionItem1"),
  instructionItem2: document.getElementById("instructionItem2"),
  instructionItem3: document.getElementById("instructionItem3"),
  instructionItem4: document.getElementById("instructionItem4"),
  sectionAddButtons: document.getElementById("sectionAddButtons"),
  outlineTitle: document.getElementById("outlineTitle"),
  studentInfoTitle: document.getElementById("studentInfoTitle"),
  titleLabel: document.getElementById("titleLabel"),
  courseLabel: document.getElementById("courseLabel"),
  teacherLabel: document.getElementById("teacherLabel"),
  dateLabel: document.getElementById("dateLabel"),
  studentNameLabel: document.getElementById("studentNameLabel"),
  languageLabel: document.getElementById("languageLabel"),
  writingModeLabel: document.getElementById("writingModeLabel"),
  gradeSectionLabel: document.getElementById("gradeSectionLabel"),
  topicLabel: document.getElementById("topicLabel"),
  modeDescription: document.getElementById("modeDescription"),
  essayIntroductionHeading: document.getElementById("essayIntroductionHeading"),
  essayBody1Heading: document.getElementById("essayBody1Heading"),
  essayBody2Heading: document.getElementById("essayBody2Heading"),
  essayBody3Heading: document.getElementById("essayBody3Heading"),
  essayConclusionHeading: document.getElementById("essayConclusionHeading"),
  paragraphTopicSentenceHeading: document.getElementById("paragraphTopicSentenceHeading"),
  paragraphSupportingSentencesHeading: document.getElementById("paragraphSupportingSentencesHeading"),
  paragraphConcludingSentenceHeading: document.getElementById("paragraphConcludingSentenceHeading"),
  outlineList: document.getElementById("outlineList"),
  resetBtn: document.getElementById("resetBtn"),
  loadExampleBtn: document.getElementById("loadExampleBtn"),
  saveDraftBtn: document.getElementById("saveDraftBtn"),
  loadSavedDraftBtn: document.getElementById("loadSavedDraftBtn"),
  submitBtn: document.getElementById("submitBtn"),
  saveState: document.getElementById("saveState")
};

const sectionInputs = {
  essayIntroduction: document.getElementById("section-essayIntroduction"),
  essayBody1: document.getElementById("section-essayBody1"),
  essayBody2: document.getElementById("section-essayBody2"),
  essayBody3: document.getElementById("section-essayBody3"),
  essayConclusion: document.getElementById("section-essayConclusion"),
  paragraphTopicSentence: document.getElementById("section-paragraphTopicSentence"),
  paragraphSupportingSentences: document.getElementById("section-paragraphSupportingSentences"),
  paragraphConcludingSentence: document.getElementById("section-paragraphConcludingSentence")
};

init();

function init() {
  attachRestrictions();
  attachInputListeners();
  updateLanguageUI();
  updateModeUI();
  updateStatusBadge();
  setFormLocked(state.status === "Submitted");

  state.intervalTimer = setInterval(() => {
    void saveDraft("interval");
  }, 15000);
}

function generateId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `notebook-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeLanguage(value) {
  return value === "en" ? "en" : "es";
}

function normalizeMode(value) {
  return value === "paragraph" ? "paragraph" : "essay";
}

function getCopy(language = state.language) {
  return TRANSLATIONS[normalizeLanguage(language)];
}

function fillTemplate(template, values = {}) {
  return Object.entries(values).reduce((result, [key, value]) => result.replace(`{${key}}`, value), template);
}

function getActiveSectionKeys(mode = state.mode) {
  return state.activeSections[mode] || [];
}

function isSectionActive(sectionKey, mode = state.mode) {
  return getActiveSectionKeys(mode).includes(sectionKey);
}

function getVisibleSections(mode = state.mode) {
  return MODE_CONFIGS[mode].sections.filter((section) => isSectionActive(section.key, mode));
}

function setActiveSectionsForMode(mode, sectionKeys) {
  const orderedKeys = getModeSectionKeys(mode).filter((key) => sectionKeys.includes(key));
  state.activeSections[mode] = orderedKeys;
}

function attachInputListeners() {
  const textInputs = [
    elements.title,
    elements.course,
    elements.teacher,
    elements.studentName,
    elements.gradeSection,
    elements.date,
    elements.topic,
    ...Object.values(sectionInputs)
  ];

  textInputs.forEach((input) => {
    input.addEventListener("input", () => {
      if (state.status === "Submitted") {
        return;
      }

      if (input === elements.studentName) {
        maybeStartTimerFromStudentName();
      }

      persistLocalBackup();
      queueIdleSave();
    });
  });

  elements.languageSelect.addEventListener("change", (event) => {
    onLanguageChange(event.target.value);
  });

  elements.writingModeSelect.addEventListener("change", (event) => {
    onModeChange(event.target.value);
  });

  elements.resetBtn.addEventListener("click", () => {
    resetAllNotebook();
  });

  elements.loadExampleBtn.addEventListener("click", () => {
    loadExampleNotebook();
  });

  elements.saveDraftBtn.addEventListener("click", () => {
    void saveDraft("manual");
  });

  elements.loadSavedDraftBtn.addEventListener("click", () => {
    const localDraft = safeParseLocalDraft();
    if (!localDraft) {
      elements.saveState.textContent = getCopy().messages.noLocalDraft;
      return;
    }

    applyReportToUI(localDraft);
    elements.saveState.textContent = fillTemplate(getCopy().messages.localDraftLoaded, {
      time: new Date().toLocaleTimeString()
    });
  });

  elements.submitBtn.addEventListener("click", () => {
    void submitFinalReport();
  });

  document.querySelectorAll(".remove-section-btn").forEach((button) => {
    button.addEventListener("click", () => {
      removeSection(button.dataset.mode, button.dataset.sectionKey);
    });
  });

  elements.sectionAddButtons.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action='add-section']");
    if (!button) {
      return;
    }

    addSection(button.dataset.mode, button.dataset.sectionKey);
  });
}

function onLanguageChange(language) {
  if (state.status === "Submitted") {
    return;
  }

  state.language = normalizeLanguage(language);
  localStorage.setItem(NOTEBOOK_LANGUAGE_KEY, state.language);
  updateLanguageUI();
  persistLocalBackup();
  queueIdleSave();
}

function onModeChange(mode) {
  if (state.status === "Submitted") {
    return;
  }

  state.mode = normalizeMode(mode);
  updateModeUI();
  persistLocalBackup();
  queueIdleSave();
}

function updateLanguageUI() {
  const copy = getCopy();
  document.documentElement.lang = state.language;
  document.title = copy.documentTitle;

  elements.heroSubtitle.textContent = copy.heroSubtitle;
  elements.authorEyebrow.textContent = copy.authorEyebrow;
  elements.authorDescription.textContent = copy.authorDescription;
  elements.authorLink.textContent = copy.authorLink;
  elements.instructionsTitle.textContent = copy.instructionsTitle;
  elements.instructionItem1.textContent = copy.instructionsItems[0];
  elements.instructionItem2.textContent = copy.instructionsItems[1];
  elements.instructionItem3.textContent = copy.instructionsItems[2];
  elements.instructionItem4.textContent = copy.instructionsItems[3];
  elements.outlineTitle.textContent = copy.outlineTitle;
  elements.studentInfoTitle.textContent = copy.studentInfoTitle;
  elements.titleLabel.textContent = copy.titleLabel;
  elements.courseLabel.textContent = copy.courseLabel;
  elements.teacherLabel.textContent = copy.teacherLabel;
  elements.dateLabel.textContent = copy.dateLabel;
  elements.studentNameLabel.textContent = copy.studentNameLabel;
  elements.languageLabel.textContent = copy.languageLabel;
  elements.writingModeLabel.textContent = copy.writingModeLabel;
  elements.gradeSectionLabel.textContent = copy.gradeSectionLabel;
  elements.topicLabel.textContent = copy.topicLabel;
  elements.course.placeholder = copy.coursePlaceholder;
  elements.topic.placeholder = copy.topicPlaceholder;
  elements.languageSelect.options[0].text = copy.languageOptions.es;
  elements.languageSelect.options[1].text = copy.languageOptions.en;
  elements.essayIntroductionHeading.textContent = copy.sections.essayIntroduction;
  elements.essayBody1Heading.textContent = copy.sections.essayBody1;
  elements.essayBody2Heading.textContent = copy.sections.essayBody2;
  elements.essayBody3Heading.textContent = copy.sections.essayBody3;
  elements.essayConclusionHeading.textContent = copy.sections.essayConclusion;
  elements.paragraphTopicSentenceHeading.textContent = copy.sections.paragraphTopicSentence;
  elements.paragraphSupportingSentencesHeading.textContent = copy.sections.paragraphSupportingSentences;
  elements.paragraphConcludingSentenceHeading.textContent = copy.sections.paragraphConcludingSentence;
  elements.resetBtn.textContent = copy.buttons.reset;
  elements.loadExampleBtn.textContent = copy.buttons.loadExample;
  elements.saveDraftBtn.textContent = copy.buttons.saveDraft;
  elements.loadSavedDraftBtn.textContent = copy.buttons.loadSavedDraft;
  document.querySelectorAll(".remove-section-btn").forEach((button) => {
    button.textContent = copy.removeSection;
  });

  updateModeUI();
  updateStatusBadge();
}

function updateModeUI() {
  const copy = getCopy();
  const modeCards = document.querySelectorAll(".mode-card");

  modeCards.forEach((card) => {
    const isCurrentMode = card.dataset.mode === state.mode;
    const isVisibleSection = isSectionActive(card.dataset.sectionKey, card.dataset.mode);
    card.classList.toggle("is-hidden", !isCurrentMode || !isVisibleSection);
  });

  elements.languageSelect.value = state.language;
  elements.writingModeSelect.value = state.mode;
  elements.writingModeSelect.options[0].text = copy.modeNames.essay;
  elements.writingModeSelect.options[1].text = copy.modeNames.paragraph;
  elements.modeDescription.textContent = copy.modeDescriptions[state.mode];
  elements.submitBtn.textContent = copy.modeDownload[state.mode];
  renderSectionManager();
  renderOutline();
}

function renderSectionManager() {
  const copy = getCopy();
  const hiddenSections = MODE_CONFIGS[state.mode].sections.filter((section) => !isSectionActive(section.key, state.mode));

  elements.sectionAddButtons.innerHTML = "";

  if (hiddenSections.length === 0) {
    elements.sectionAddButtons.classList.add("is-hidden");
    return;
  }

  elements.sectionAddButtons.classList.remove("is-hidden");

  hiddenSections.forEach((section) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "section-toggle-btn add-section-btn";
    button.dataset.action = "add-section";
    button.dataset.mode = state.mode;
    button.dataset.sectionKey = section.key;
    button.textContent = `${copy.addSection}: ${getPrintableSectionLabel(copy.sections[section.labelKey])}`;
    elements.sectionAddButtons.appendChild(button);
  });
}

function renderOutline() {
  const copy = getCopy();
  const visibleSections = getVisibleSections(state.mode);

  elements.outlineList.innerHTML = "";

  [{ href: "#studentInfo", label: copy.studentInfoOutline }]
    .concat(visibleSections.map((section) => ({ href: `#sec-${section.key}`, label: copy.sections[section.labelKey] })))
    .forEach((item) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      li.appendChild(link);
      elements.outlineList.appendChild(li);
    });
}

function maybeStartTimerFromStudentName() {
  if (state.startedAt > 0 || !elements.studentName.value.trim()) {
    return;
  }

  state.startedAt = Date.now();
  localStorage.setItem(NOTEBOOK_STARTED_AT_KEY, String(state.startedAt));
}

function collectSections() {
  const sections = {};
  ALL_SECTION_KEYS.forEach((key) => {
    sections[key] = String(sectionInputs[key].value || "").trim();
  });
  return sections;
}

function removeSection(mode, sectionKey) {
  if (state.status === "Submitted" || mode !== state.mode || !isSectionActive(sectionKey, mode)) {
    return;
  }

  setActiveSectionsForMode(
    mode,
    getActiveSectionKeys(mode).filter((key) => key !== sectionKey)
  );

  if (sectionInputs[sectionKey]) {
    sectionInputs[sectionKey].value = "";
  }

  updateModeUI();
  persistLocalBackup();
  queueIdleSave();
}

function addSection(mode, sectionKey) {
  if (state.status === "Submitted" || mode !== state.mode || isSectionActive(sectionKey, mode)) {
    return;
  }

  setActiveSectionsForMode(mode, [...getActiveSectionKeys(mode), sectionKey]);
  updateModeUI();
  persistLocalBackup();
  queueIdleSave();
}

function collectReport() {
  return {
    id: state.notebookId,
    teacherEmail: "",
    title: elements.title.value.trim(),
    course: elements.course.value.trim(),
    teacher: elements.teacher.value.trim(),
    studentName: elements.studentName.value.trim(),
    gradeSection: elements.gradeSection.value.trim(),
    date: elements.date.value,
    topic: elements.topic.value.trim(),
    language: state.language,
    mode: state.mode,
    activeSections: {
      essay: getActiveSectionKeys("essay").slice(),
      paragraph: getActiveSectionKeys("paragraph").slice()
    },
    startedAt: state.startedAt,
    timeSpentSeconds: getTimeSpentSeconds(),
    status: state.status,
    sections: collectSections()
  };
}

function applyReportToUI(report) {
  const safeReport = report && typeof report === "object" ? report : {};

  if (safeReport.id) {
    state.notebookId = safeReport.id;
    localStorage.setItem(NOTEBOOK_ID_KEY, state.notebookId);
  }

  if (Object.prototype.hasOwnProperty.call(safeReport, "startedAt")) {
    const parsedStartedAt = Number(safeReport.startedAt);
    state.startedAt = Number.isFinite(parsedStartedAt) && parsedStartedAt > 0 ? parsedStartedAt : 0;
    localStorage.setItem(NOTEBOOK_STARTED_AT_KEY, String(state.startedAt));
  }

  state.language = normalizeLanguage(safeReport.language || state.language);
  state.mode = normalizeMode(safeReport.mode);
  state.status = safeReport.status === "Submitted" ? "Submitted" : "Draft";
  state.activeSections = normalizeActiveSections(safeReport.activeSections);

  localStorage.setItem(NOTEBOOK_LANGUAGE_KEY, state.language);

  elements.title.value = safeReport.title || "";
  elements.course.value = safeReport.course || "";
  elements.teacher.value = safeReport.teacher || "";
  elements.studentName.value = safeReport.studentName || "";
  elements.gradeSection.value = safeReport.gradeSection || "";
  elements.date.value = safeReport.date || "";
  elements.topic.value = safeReport.topic || "";

  ALL_SECTION_KEYS.forEach((key) => {
    sectionInputs[key].value = safeReport.sections?.[key] || "";
  });

  updateLanguageUI();
  setFormLocked(state.status === "Submitted");
}

function persistLocalBackup() {
  localStorage.setItem(NOTEBOOK_ID_KEY, state.notebookId);
  localStorage.setItem(NOTEBOOK_LANGUAGE_KEY, state.language);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(collectReport()));
}

function loadLocalDraft() {
  const localDraft = safeParseLocalDraft();
  if (!localDraft) {
    return;
  }
  applyReportToUI(localDraft);
}

function safeParseLocalDraft() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch (_error) {
    return null;
  }
}

async function syncDraftFromServer() {
  if (!state.remoteEnabled || !state.notebookId) {
    return;
  }

  try {
    const response = await fetch(`/api/report/${encodeURIComponent(state.notebookId)}`);
    if (!response.ok) {
      if ([404, 405, 501].includes(response.status)) {
        state.remoteEnabled = false;
      }
      return;
    }

    const payload = await response.json();
    if (!payload.report) {
      return;
    }

    const localDraft = safeParseLocalDraft();
    if (!localDraft || payload.report.status === "Submitted") {
      applyReportToUI(payload.report);
      persistLocalBackup();
    }
  } catch (_error) {
    state.remoteEnabled = false;
  }
}

function queueIdleSave() {
  clearTimeout(state.idleTimer);
  state.idleTimer = setTimeout(() => {
    void saveDraft("idle");
  }, 3000);
}

async function saveDraft(trigger) {
  if (state.status === "Submitted") {
    return;
  }

  if (state.isSaving) {
    state.pendingSave = true;
    return;
  }

  persistLocalBackup();

  if (!state.remoteEnabled) {
    elements.saveState.textContent = fillTemplate(getCopy().messages.draftSavedLocal, {
      time: new Date().toLocaleTimeString()
    });
    return;
  }

  const report = collectReport();
  state.isSaving = true;

  if (trigger === "manual") {
    elements.saveState.textContent = getCopy().messages.savingDraft;
  }

  try {
    const response = await fetch("/api/draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ report })
    });

    const payload = await readResponse(response);
    if (!response.ok) {
      const error = new Error(payload.error || sanitizeServerErrorMessage(""));
      error.isServerResponse = true;
      error.status = response.status;
      throw error;
    }

    state.status = "Draft";
    updateStatusBadge();
    elements.saveState.textContent = fillTemplate(getCopy().messages.draftSaved, {
      time: new Date().toLocaleTimeString()
    });
  } catch (error) {
    if (error && error.isServerResponse && [404, 405, 501].includes(Number(error.status))) {
      state.remoteEnabled = false;
      elements.saveState.textContent = fillTemplate(getCopy().messages.draftSavedLocal, {
        time: new Date().toLocaleTimeString()
      });
    } else {
      elements.saveState.textContent = error?.message || getCopy().messages.unknownError;
    }
  } finally {
    state.isSaving = false;
    if (state.pendingSave) {
      state.pendingSave = false;
      void saveDraft("queued");
    }
  }
}

async function submitFinalReport() {
  if (state.status === "Submitted") {
    return;
  }

  const report = collectReport();
  const validationMessage = validateReport(report);
  if (validationMessage) {
    window.alert(validationMessage);
    return;
  }

  elements.submitBtn.disabled = true;
  elements.saveState.textContent = getCopy().messages.preparingFinal;

  try {
    let pdfBlob = null;

    if (state.remoteEnabled) {
      pdfBlob = await tryServerSubmit(report);
    }

    if (!pdfBlob) {
      pdfBlob = generatePdfInBrowser(report);
    }

    downloadPdf(pdfBlob, `${safeFileName(report.title)}.pdf`);

    state.status = "Submitted";
    persistLocalBackup();
    updateStatusBadge();
    setFormLocked(true);

    clearInterval(state.intervalTimer);
    state.intervalTimer = null;
    clearTimeout(state.idleTimer);
    state.idleTimer = null;

    elements.saveState.textContent = getCopy().messages.finalDownloaded;
    window.alert(getCopy().alerts.finalDownloaded);
  } catch (error) {
    elements.saveState.textContent = error?.message || getCopy().messages.unknownError;
    elements.submitBtn.disabled = false;
  }
}

async function tryServerSubmit(report) {
  try {
    const response = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ report })
    });

    if (!response.ok) {
      const payload = await readResponse(response);
      if ([404, 405, 501].includes(response.status)) {
        state.remoteEnabled = false;
        return null;
      }
      throw new Error(payload.error || getCopy(report.language).messages.unknownError);
    }

    return response.blob();
  } catch (error) {
    if (error instanceof TypeError) {
      state.remoteEnabled = false;
      return null;
    }
    throw error;
  }
}

function validateReport(report) {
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

function getPrintableSectionLabel(label) {
  return String(label || "").replace(/^[IVX]+\.\s*/i, "").trim();
}

function buildPrintableSections(report) {
  const mode = normalizeMode(report.mode);
  const modeConfig = MODE_CONFIGS[mode];
  const copy = getCopy(report.language);
  const activeSections = normalizeActiveSections(report.activeSections)[mode];

  return modeConfig.sections
    .filter((section) => activeSections.includes(section.key))
    .map((section) => ({
      label: getPrintableSectionLabel(copy.sections[section.labelKey]),
      value: String(report.sections?.[section.key] || "").trim()
    }))
    .filter((section) => section.value.length > 0);
}

function generatePdfInBrowser(report) {
  if (!window.jspdf || typeof window.jspdf.jsPDF !== "function") {
    return generateBasicPdfBlob(report);
  }

  const { jsPDF } = window.jspdf;
  const copy = getCopy(report.language);
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 72;
  const maxTextWidth = pageWidth - margin * 2;
  let y = margin;

  const ensureSpace = (needed) => {
    if (y + needed > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const drawParagraph = (text, options = {}) => {
    const { bold = false, size = 12, lineHeight = 17, align = "left" } = options;
    doc.setFont("times", bold ? "bold" : "normal").setFontSize(size);
    const lines = doc.splitTextToSize(text, maxTextWidth);
    const needed = lines.length * lineHeight + 4;
    ensureSpace(needed);
    doc.text(lines, align === "center" ? pageWidth / 2 : margin, y, { align, baseline: "top" });
    y += needed;
  };

  const drawSectionBlock = (number, label, value) => {
    const headingText = `${number}. ${label}`;
    doc.setFont("times", "bold").setFontSize(13);
    const headingLines = doc.splitTextToSize(headingText, maxTextWidth);
    const headingLineHeight = 18;

    doc.setFont("times", "normal").setFontSize(12);
    const bodyLines = doc.splitTextToSize(value, maxTextWidth);
    const bodyLineHeight = 18;

    const minBodyLines = Math.min(3, bodyLines.length || 1);
    const minSectionHeight = headingLines.length * headingLineHeight + minBodyLines * bodyLineHeight + 18;
    ensureSpace(minSectionHeight);

    doc.setFont("times", "bold").setFontSize(13);
    doc.text(headingLines, margin, y, { baseline: "top" });
    y += headingLines.length * headingLineHeight + 4;

    doc.setFont("times", "normal").setFontSize(12);
    let remainingLines = [...bodyLines];

    while (remainingLines.length > 0) {
      const availableHeight = pageHeight - margin - y;
      const linesThatFit = Math.max(1, Math.floor((availableHeight - 4) / bodyLineHeight));
      const chunk = remainingLines.splice(0, linesThatFit);
      doc.text(chunk, margin, y, { baseline: "top" });
      y += chunk.length * bodyLineHeight + 4;

      if (remainingLines.length > 0) {
        doc.addPage();
        y = margin;
      }
    }

    y += 6;
  };

  const drawInfoTable = () => {
    const cardX = margin;
    const cardWidth = maxTextWidth;
    const innerPadding = 18;
    const columnGap = 16;
    const topInset = 22;
    const dividerColor = [214, 199, 172];
    const labelColor = [145, 102, 48];
    const valueColor = [24, 38, 61];
    const cardFill = [252, 249, 243];
    const cardStroke = [188, 158, 118];
    const topicFill = [247, 240, 227];
    const timeFill = [250, 245, 237];
    const accentFill = [201, 165, 103];
    const rows = [
      [
        { label: copy.infoTable.student, value: report.studentName || copy.notSpecified },
        { label: copy.infoTable.teacher, value: report.teacher || copy.notSpecified }
      ],
      [
        { label: copy.infoTable.course, value: report.course || copy.notSpecified },
        { label: copy.infoTable.date, value: report.date || copy.notSpecified }
      ],
      [{ label: copy.infoTable.topic, value: report.topic || copy.notSpecified, full: true }],
      [{ label: copy.infoTable.timeSpent, value: formatDuration(report.timeSpentSeconds || getTimeSpentSeconds()), full: true }]
    ];

    const measureBlock = (block, width) => {
      doc.setFont("times", "bold").setFontSize(8.5);
      const labelLines = doc.splitTextToSize(String(block.label || "").toUpperCase(), width);
      const upperLabel = String(block.label || "").toUpperCase();
      const valueSize = upperLabel === String(copy.infoTable.timeSpent || "").toUpperCase() ? 14 : block.full ? 13.5 : 16;
      const valueLineHeight = upperLabel === String(copy.infoTable.timeSpent || "").toUpperCase() ? 18 : block.full ? 18 : 20;
      doc.setFont("times", "bold").setFontSize(valueSize);
      const valueLines = doc.splitTextToSize(String(block.value || ""), width);
      return {
        labelLines,
        valueLines,
        valueSize,
        valueLineHeight,
        height: labelLines.length * 10 + valueLines.length * valueLineHeight + 26
      };
    };

    const layouts = rows.map((row) => {
      if (row[0].full) {
        const width = cardWidth - innerPadding * 2;
        const block = measureBlock(row[0], width);
        return { type: "full", height: block.height, widths: [width], blocks: [block] };
      }

      const width = (cardWidth - innerPadding * 2 - columnGap) / 2;
      const leftBlock = measureBlock(row[0], width);
      const rightBlock = measureBlock(row[1], width);
        return { type: "split", height: Math.max(leftBlock.height, rightBlock.height), widths: [width, width], blocks: [leftBlock, rightBlock] };
    });

    const cardHeight = topInset + layouts.reduce((sum, row) => sum + row.height, 0) + 16;
    ensureSpace(cardHeight + 8);

    doc.setDrawColor(...cardStroke);
    doc.setFillColor(...cardFill);
    doc.roundedRect(cardX, y, cardWidth, cardHeight, 12, 12, "FD");
    doc.setFillColor(...accentFill);
    doc.roundedRect(cardX + innerPadding, y + 14, cardWidth - innerPadding * 2, 3, 2, 2, "F");

    let rowTop = y + topInset;
    layouts.forEach((layout, rowIndex) => {
      if (rowIndex === 2) {
        doc.setFillColor(...topicFill);
        doc.roundedRect(cardX + 8, rowTop + 4, cardWidth - 16, layout.height - 2, 8, 8, "F");
      }

      if (rowIndex === 3) {
        doc.setFillColor(...timeFill);
        doc.roundedRect(cardX + 8, rowTop + 4, cardWidth - 16, layout.height - 6, 8, 8, "F");
      }

      if (rowIndex > 0) {
        doc.setDrawColor(...dividerColor);
        doc.setLineWidth(0.6);
        doc.line(cardX + 1, rowTop, cardX + cardWidth - 1, rowTop);
      }

      if (layout.type === "split") {
        const dividerX = cardX + innerPadding + layout.widths[0] + columnGap / 2;
        doc.line(dividerX, rowTop + 7, dividerX, rowTop + layout.height - 7);
      }

      let blockX = cardX + innerPadding;
      layout.blocks.forEach((block, blockIndex) => {
        doc.setFont("times", "bold").setFontSize(8.5).setTextColor(...labelColor);
        doc.text(block.labelLines, blockX, rowTop + 12, { baseline: "top" });
        doc.setFont("times", "bold").setFontSize(block.valueSize).setTextColor(...valueColor);
        doc.text(block.valueLines, blockX, rowTop + 30, { baseline: "top" });
        blockX += (layout.widths[blockIndex] || 0) + columnGap;
      });

      rowTop += layout.height;
    });

    doc.setTextColor(17, 17, 17);
    y += cardHeight + 18;
  };

  drawParagraph(report.title || copy.documentTitle, { bold: true, size: 20, lineHeight: 24, align: "center" });
  y += 10;
  drawInfoTable();

  buildPrintableSections(report).forEach((section, index) => {
    drawSectionBlock(index + 1, section.label, section.value);
  });

  return doc.output("blob");
}

function generateBasicPdfBlob(report) {
  const copy = getCopy(report.language);
  const printableSections = buildPrintableSections(report);
  const lines = [
    report.title || copy.documentTitle,
    `${copy.infoTable.student}: ${report.studentName || copy.notSpecified} | ${copy.infoTable.teacher}: ${report.teacher || copy.notSpecified}`,
    `${copy.infoTable.course}: ${report.course || copy.notSpecified} | ${copy.infoTable.date}: ${report.date || copy.notSpecified}`,
    `${copy.infoTable.topic}: ${report.topic || copy.notSpecified}`,
    `${copy.infoTable.timeSpent}: ${formatDuration(report.timeSpentSeconds || getTimeSpentSeconds())}`,
    ""
  ];

  printableSections.forEach((section, index) => {
    lines.push(`${index + 1}. ${section.label}`);
    lines.push(...wrapPlainText(section.value));
    lines.push("");
  });

  const escapePdfText = (value) => String(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const contentLines = ["BT", "/F1 11 Tf"];
  let vertical = 740;

  lines.forEach((line) => {
    if (vertical < 52) {
      return;
    }
    contentLines.push(`1 0 0 1 72 ${vertical} Tm (${escapePdfText(line)}) Tj`);
    vertical -= 14;
  });

  contentLines.push("ET");

  const stream = `${contentLines.join("\n")}\n`;
  const objects = [];
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  objects.push(
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n"
  );
  objects.push(`4 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}endstream\nendobj\n`);
  objects.push("5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>\nendobj\n");

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let index = 1; index < offsets.length; index += 1) {
    pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

function wrapPlainText(text, maxChars = 95) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    if ((line + " " + word).trim().length <= maxChars) {
      line = (line + " " + word).trim();
    } else {
      if (line) {
        lines.push(line);
      }
      line = word;
    }
  });

  if (line) {
    lines.push(line);
  }

  return lines;
}

function getTimeSpentSeconds() {
  if (!Number.isFinite(state.startedAt) || state.startedAt <= 0) {
    return 0;
  }
  return Math.max(0, Math.round((Date.now() - state.startedAt) / 1000));
}

function formatDuration(seconds) {
  const safeSeconds = Math.max(0, Number(seconds) || 0);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const secs = safeSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
}

function loadExampleNotebook() {
  if (state.status === "Submitted") {
    return;
  }

  const exampleReport = state.mode === "essay" ? getEssayExample() : getParagraphExample();
  applyReportToUI(exampleReport);
  persistLocalBackup();
  elements.saveState.textContent = fillTemplate(getCopy().messages.exampleLoaded, {
    mode: getCopy().modeNames[state.mode]
  });
  queueIdleSave();
}

function getEssayExample() {
  const example = getCopy().examples.essay;
  return {
    id: state.notebookId,
    teacherEmail: "",
    title: example.title,
    course: example.course,
    teacher: example.teacher,
    studentName: example.studentName,
    gradeSection: example.gradeSection,
    date: example.date,
    topic: example.topic,
    language: state.language,
    mode: "essay",
    startedAt: 0,
    status: "Draft",
    sections: {
      essayIntroduction: example.sections.essayIntroduction,
      essayBody1: example.sections.essayBody1,
      essayBody2: example.sections.essayBody2,
      essayBody3: example.sections.essayBody3,
      essayConclusion: example.sections.essayConclusion,
      paragraphTopicSentence: "",
      paragraphSupportingSentences: "",
      paragraphConcludingSentence: ""
    }
  };
}

function getParagraphExample() {
  const example = getCopy().examples.paragraph;
  return {
    id: state.notebookId,
    teacherEmail: "",
    title: example.title,
    course: example.course,
    teacher: example.teacher,
    studentName: example.studentName,
    gradeSection: example.gradeSection,
    date: example.date,
    topic: example.topic,
    language: state.language,
    mode: "paragraph",
    startedAt: 0,
    status: "Draft",
    sections: {
      essayIntroduction: "",
      essayBody1: "",
      essayBody2: "",
      essayBody3: "",
      essayConclusion: "",
      paragraphTopicSentence: example.sections.paragraphTopicSentence,
      paragraphSupportingSentences: example.sections.paragraphSupportingSentences,
      paragraphConcludingSentence: example.sections.paragraphConcludingSentence
    }
  };
}

function resetAllNotebook() {
  if (!window.confirm(getCopy().alerts.resetConfirm)) {
    return;
  }

  if (state.intervalTimer) {
    clearInterval(state.intervalTimer);
    state.intervalTimer = null;
  }

  if (state.idleTimer) {
    clearTimeout(state.idleTimer);
    state.idleTimer = null;
  }

  state.notebookId = generateId();
  state.startedAt = 0;
  state.status = "Draft";
  state.mode = "essay";
  state.activeSections = createDefaultActiveSections();
  state.remoteEnabled = true;

  localStorage.removeItem(STORAGE_KEY);
  localStorage.setItem(NOTEBOOK_ID_KEY, state.notebookId);
  localStorage.setItem(NOTEBOOK_STARTED_AT_KEY, "0");
  localStorage.setItem(NOTEBOOK_LANGUAGE_KEY, state.language);

  applyReportToUI({
    id: state.notebookId,
    title: "",
    course: "",
    teacher: "",
    studentName: "",
    gradeSection: "",
    date: "",
    topic: "",
    language: state.language,
    mode: "essay",
    startedAt: 0,
    status: "Draft",
    sections: {}
  });

  state.intervalTimer = setInterval(() => {
    void saveDraft("interval");
  }, 15000);

  elements.saveState.textContent = getCopy().messages.resetDone;
}

function updateStatusBadge() {
  return;
}

function setFormLocked(locked) {
  const controls = document.querySelectorAll("input, textarea, select, button");
  controls.forEach((control) => {
    if (control === elements.resetBtn) {
      return;
    }
    control.disabled = locked;
  });
}

function downloadPdf(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function safeFileName(value) {
  const clean = String(value || "")
    .replace(/[^a-zA-Z0-9-_ ]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
  return clean || "school-writing-notebook";
}

function sanitizeServerErrorMessage(message) {
  const raw = String(message || "").trim();
  if (!raw) {
    return getCopy().messages.cloudUnavailable;
  }

  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(raw) || /^<!doctype html>/i.test(raw);
  if (looksLikeHtml) {
    return getCopy().messages.cloudUnavailable;
  }

  return raw;
}

async function readResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  if (!text) {
    return { error: getCopy().messages.unknownError };
  }

  return { error: sanitizeServerErrorMessage(text) };
}

function attachRestrictions() {
  const blockEvent = (event) => {
    event.preventDefault();
    event.stopPropagation();
    showRestrictionAlert();
  };

  ["paste", "copy", "cut", "drop", "dragstart"].forEach((eventName) => {
    document.addEventListener(eventName, blockEvent, true);
  });

  document.addEventListener(
    "beforeinput",
    (event) => {
      const blockedTypes = new Set([
        "insertFromPaste",
        "insertFromDrop",
        "insertFromYank",
        "deleteByCut",
        "insertFromPasteAsQuotation"
      ]);

      if (blockedTypes.has(event.inputType)) {
        blockEvent(event);
      }
    },
    true
  );

  document.addEventListener(
    "keydown",
    (event) => {
      const key = event.key.toLowerCase();
      const code = String(event.code || "").toLowerCase();
      const withCommandKey = event.ctrlKey || event.metaKey;
      const refreshShortcut = key === "f5" || (withCommandKey && (key === "r" || code === "keyr"));
      if (refreshShortcut) {
        return;
      }

      const blockedShortcuts = withCommandKey && ["c", "v", "x", "insert"].includes(key);
      const shiftInsert = event.shiftKey && key === "insert";
      if (blockedShortcuts || shiftInsert) {
        blockEvent(event);
      }
    },
    true
  );

  document.addEventListener("contextmenu", blockEvent, true);
  document.addEventListener(
    "selectstart",
    (event) => {
      if (event.target instanceof Element && event.target.closest("select, option, button, a, label")) {
        return;
      }
      blockEvent(event);
    },
    true
  );

  document.addEventListener(
    "selectionchange",
    () => {
      const active = document.activeElement;

      if (active instanceof HTMLTextAreaElement) {
        if (active.selectionStart !== active.selectionEnd) {
          active.setSelectionRange(active.selectionEnd, active.selectionEnd);
        }
        return;
      }

      if (active instanceof HTMLInputElement && SELECTABLE_INPUT_TYPES.has(active.type)) {
        if (active.selectionStart !== active.selectionEnd) {
          active.setSelectionRange(active.selectionEnd, active.selectionEnd);
        }
        return;
      }

      const selection = window.getSelection();
      if (selection && !selection.isCollapsed) {
        selection.removeAllRanges();
      }
    },
    true
  );
}

function showRestrictionAlert() {
  const now = Date.now();
  if (now - state.restrictionAlertAt < 1500) {
    return;
  }

  state.restrictionAlertAt = now;
  window.alert(getCopy().alerts.copyPasteDisabled);
}
