import Dexie, { type EntityTable } from "dexie";
export interface BaseRecord { id:string; title:string; createdAt:string; updatedAt:string; archivedAt?:string; tags:string[]; }
export interface ResearchIdea extends BaseRecord { description:string; researchArea:string; researchQuestion:string; status:"inbox"|"exploring"|"developing"|"completed"; feasibility:"low"|"medium"|"high"|"unassessed"; }
export interface LiteratureItem extends BaseRecord { authors:string; year:string; publication:string; doi:string; url:string; abstract:string; researchMethod:string; keyFindings:string; limitations:string; relevance:"high"|"medium"|"low"|"not-reviewed"; decision:"include"|"maybe"|"exclude"|"not-decided"; personalNotes:string; }
export interface ResearchProject extends BaseRecord { researchArea:string; researchQuestion:string; objectives:string; methodology:string; designTemplate:string; status:"planning"|"active"|"on-hold"|"completed"; startDate:string; targetDate:string; milestones:string; projectNotes:string; }
export interface WritingDraft extends BaseRecord { projectId:string; section:string; content:string; status:"outline"|"draft"|"review"|"final"; }
export interface ResearchJournalEntry extends BaseRecord { projectId:string; entryDate:string; entryType:"idea"|"progress"|"reflection"|"decision"; content:string; }
export interface KnowledgeNote extends BaseRecord { body:string; subject:string; pinned:boolean; }
export interface KnowledgeResource extends BaseRecord { kind:"concept"|"course"|"case-study"; category:string; summary:string; content:string; courseCode:string; source:string; relatedIds:string[]; }
export interface LearningPath extends BaseRecord { description:string; status:"not-started"|"in-progress"|"completed"|"paused"; progress:number; targetDate:string; }
export interface LearningCourse extends BaseRecord { provider:string; courseCode:string; description:string; url:string; status:"planned"|"in-progress"|"completed"|"paused"; progress:number; startDate:string; targetDate:string; }
export interface SkillRecord extends BaseRecord { category:string; currentLevel:string; targetLevel:string; progress:number; status:"learning"|"practising"|"confident"; nextStep:string; evidence:string; }
export interface LearningJournalEntry extends BaseRecord { entryDate:string; skillId:string; durationMinutes:number; content:string; takeaway:string; }
export interface DatasetRecord extends BaseRecord { fileName:string; mimeType:string; sizeBytes:number; rowCount:number; columnCount:number; headers:string[]; rows:string[][]; blob:Blob; }
class AcademicDatabase extends Dexie {
 researchIdeas!:EntityTable<ResearchIdea,"id">; literature!:EntityTable<LiteratureItem,"id">;
 researchProjects!:EntityTable<ResearchProject,"id">; writingDrafts!:EntityTable<WritingDraft,"id">; researchJournal!:EntityTable<ResearchJournalEntry,"id">;
 notes!:EntityTable<KnowledgeNote,"id">; knowledgeResources!:EntityTable<KnowledgeResource,"id">;
 learningPaths!:EntityTable<LearningPath,"id">; learningCourses!:EntityTable<LearningCourse,"id">; skills!:EntityTable<SkillRecord,"id">; learningJournal!:EntityTable<LearningJournalEntry,"id">;
 datasets!:EntityTable<DatasetRecord,"id">;
 constructor(){super("AcademicOS");
 this.version(1).stores({researchIdeas:"id,title,researchArea,status,createdAt,updatedAt,*tags",notes:"id,title,subject,pinned,createdAt,updatedAt,*tags",learningPaths:"id,title,status,createdAt,updatedAt,*tags",datasets:"id,title,fileName,createdAt,updatedAt,*tags"});
 this.version(2).stores({researchIdeas:"id,title,researchArea,status,createdAt,updatedAt,*tags",notes:"id,title,subject,pinned,createdAt,updatedAt,*tags",learningPaths:"id,title,status,createdAt,updatedAt,*tags",datasets:"id,title,fileName,createdAt,updatedAt,*tags"});
 this.version(3).stores({researchIdeas:"id,title,researchArea,status,createdAt,updatedAt,*tags",literature:"id,title,authors,year,publication,relevance,decision,createdAt,updatedAt,*tags",notes:"id,title,subject,pinned,createdAt,updatedAt,*tags",learningPaths:"id,title,status,createdAt,updatedAt,*tags",datasets:"id,title,fileName,createdAt,updatedAt,*tags"}).upgrade(async tx=>{await tx.table("datasets").toCollection().modify((r:Record<string,unknown>)=>{if(!Array.isArray(r.headers))r.headers=[];if(!Array.isArray(r.rows))r.rows=[];if(!Array.isArray(r.tags))r.tags=[];});});
 this.version(4).stores({
 researchIdeas:"id,title,researchArea,status,createdAt,updatedAt,*tags",literature:"id,title,authors,year,publication,relevance,decision,createdAt,updatedAt,*tags",
 researchProjects:"id,title,researchArea,status,targetDate,createdAt,updatedAt,*tags",writingDrafts:"id,title,projectId,section,status,createdAt,updatedAt,*tags",researchJournal:"id,title,projectId,entryDate,entryType,createdAt,updatedAt,*tags",
 notes:"id,title,subject,pinned,createdAt,updatedAt,*tags",knowledgeResources:"id,title,kind,category,courseCode,createdAt,updatedAt,*tags,*relatedIds",
 learningPaths:"id,title,status,createdAt,updatedAt,*tags",learningCourses:"id,title,provider,courseCode,status,targetDate,createdAt,updatedAt,*tags",skills:"id,title,category,status,createdAt,updatedAt,*tags",learningJournal:"id,title,entryDate,skillId,createdAt,updatedAt,*tags",
 datasets:"id,title,fileName,createdAt,updatedAt,*tags"});
 }
}
export const academicDb=new AcademicDatabase();
