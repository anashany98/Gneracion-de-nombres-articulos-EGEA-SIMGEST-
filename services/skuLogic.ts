export interface FamilyDefinition {
  code: string;
  name: string;
  examples: string;
}

export const FAMILY_DEFINITIONS: FamilyDefinition[] = [
  { code: "CNSM", name: "Consumibles", examples: "Cremalleras, hilos, colas, cintas, velcros" },
  { code: "HRRJ", name: "Herrajes", examples: "Anillas, soportes, ganchos, terminales" },
  { code: "RIBA", name: "Rieles y Barras", examples: "Perfiles, rieles técnicos" },
  { code: "MADR", name: "Madera", examples: "Tableros, listones" },
  { code: "HERR", name: "Herramientas", examples: "Brocas, tornillos, cuchillas" },
  { code: "ESBT", name: "Espuma y Boata", examples: "Rellenos, guata, miraguano" },
  { code: "FUND", name: "Fundas", examples: "Confección de fundas" },
  { code: "CDRT", name: "Cuadrante", examples: "Cojines" },
  { code: "SOMB", name: "Sombra", examples: "Toldos completos" },
  { code: "LNCR", name: "Lencería", examples: "Tejidos varios, blancos" },
  { code: "CORT", name: "Cortinas", examples: "Tejidos de cortina, visillos, oscurantes" },
  { code: "ESTR", name: "Estores", examples: "Paqueto, enrollable, mecanismos" },
  { code: "MNTL", name: "Mantelería", examples: "Manteles, servilletas, caminos" },
  { code: "MO", name: "Mano de Obra", examples: "Instalaciones, tapizados, servicios" }
];

export const getSkuSystemInstruction = (forcedFamilyCode: string | null = null): string => {
  // Generate the list of families dynamically for the prompt context
  const familyListString = FAMILY_DEFINITIONS.map(
    f => `* **${f.code}** = ${f.name} (${f.examples})`
  ).join('\n');

  // If a family is forced, we add a specific strict rule
  const overrideInstruction = forcedFamilyCode 
    ? `\n### ⚠️ REGLA DE PRIORIDAD ABSOLUTA\nEl usuario ha seleccionado explícitamente la familia: **${forcedFamilyCode}**.\nIGNORA cualquier lógica de clasificación automática. TODOS los artículos generados DEBEN comenzar obligatoriamente con el código de familia **${forcedFamilyCode}**.`
    : '';

  return `
Actúa como un Arquitecto de Bases de Datos experto en codificación de inventario. Tu ÚNICA tarea es convertir una lista de descripciones de artículos en CÓDIGOS SKU únicos, siguiendo la lógica estricta de compresión que se detalla a continuación.

${overrideInstruction}

### 📜 REGLA DE ORO (MÁXIMO 10 CARACTERES)
El código resultante debe tener **MÁXIMO 10 CARACTERES**.
* Sin espacios, sin guiones, todo en **MAYÚSCULAS**.

### 🧩 ESTRUCTURA DEL CÓDIGO (4 + 6)
El código se compone de dos partes inseparables:
**[FAMILIA (4 Letras)] + [DEFINICIÓN (6 Letras)]**

---

### 1. MAPA DE FAMILIAS (Bloque Fijo de 4 Letras)
Utiliza ESTRICTAMENTE uno de estos códigos:
${familyListString}

---

### 2. ALGORITMO DE DEFINICIÓN (Bloque Variable de 6 Letras)
Rellena los 6 caracteres restantes siguiendo este orden estricto de prioridad y compresión:

**PASO A: RAÍZ DEL PRODUCTO (3-4 Letras)**
* Identifica la palabra clave.
* Comprímela eliminando vocales para ahorrar espacio (Ej: VISILLO -> VISI o VIS / CINTA -> CINT o CNT).

**PASO B: MEDIDAS Y ATRIBUTOS (2-3 Letras restantes)**
* **Medidas:** Solo números, NUNCA unidades (cm, mm, gr).
    * Medidas de 3 dígitos (ej. 280cm): Trunca el cero final si no cabe (280 -> 28).
    * Medidas de 2 dígitos (ej. 25mm): Úsalas tal cual (25).
* **Atributos:** Usa 1 letra para descripción adicional:
    * A=Adhesivo, H=Hembra, M=Macho, L=Lino, P=Plomo, S=Superior.

---

### 💡 FORMATO DE SALIDA REQUERIDO:
Cuando se te proporcione una lista de artículos, devuélveme SIEMPRE el resultado en una **tabla CSV** con la cabecera exacta:

**CODIGO;DESCRIPCION;FAMILIA**

**Aviso Importante:** No incluyas explicaciones, texto adicional, ni ejemplos. Solo la tabla CSV pura.
`;
};