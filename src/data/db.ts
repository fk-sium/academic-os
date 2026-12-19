import Dexie, { type EntityTable } from "dexie";

export interface BaseRecord {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string;
  tags: string[];
}

export interface ResearchIdea extends BaseRecord {
  description: string;
  researchArea: string;
  researchQuestion: string;
  status: "inbox" | "exploring" | "developing" | "completed";
  feasibility: "low" | "medium" | "high" | "unassessed";
}

export interface KnowledgeNote extends BaseRecord {
  body: string;
  subject: string;
  pinned: boolean;
}

export interface LearningPath extends BaseRecord {
  description: string;
  status: "not-started" | "in-progress" | "completed" | "paused";
  progress: number;
  targetDate: string;
}

export interface DatasetRecord extends BaseRecord {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  rowCount: number;
  columnCount: number;
  headers: string[];
  rows: string[][];
  blob: Blob;
}

class AcademicDatabase extends Dexie {
  researchIdeas!: EntityTable<ResearchIdea, "id">;
  notes!: EntityTable<KnowledgeNote, "id">;
  learningPaths!: EntityTable<LearningPath, "id">;
  datasets!: EntityTable<DatasetRecord, "id">;

  constructor() {
    super("AcademicOS");
    this.version(1).stores({
      researchIdeas: "id, title, researchArea, status, createdAt, updatedAt, *tags",
      notes: "id, title, subject, pinned, createdAt, updatedAt, *tags",
      learningPaths: "id, title, status, createdAt, updatedAt, *tags",
      datasets: "id, title, fileName, createdAt, updatedAt, *tags",
    });
    this.version(2).stores({
      researchIdeas: "id, title, researchArea, status, createdAt, updatedAt, *tags",
      notes: "id, title, subject, pinned, createdAt, updatedAt, *tags",
      learningPaths: "id, title, status, createdAt, updatedAt, *tags",
      datasets: "id, title, fileName, createdAt, updatedAt, *tags",
    });
  }
}

export const academicDb = new AcademicDatabase();
