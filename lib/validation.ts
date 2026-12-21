import {z} from 'zod';
const optionalText=(max:number)=>z.string().trim().max(max).optional().default('');
const base={locale:z.enum(['fr','en']).default('fr'),name:z.string().trim().min(2).max(120),email:z.email().max(254),company:optionalText(160),phone:optionalText(40),message:optionalText(3000),privacy:z.literal(true),marketingConsent:z.boolean().default(false),website:optionalText(200),submissionId:z.uuid().optional(),sourcePage:optionalText(300)};
export const contactSchema=z.object({...base,message:z.string().trim().min(10).max(3000)});
export type LeadKind='contact';
export const schemaFor=(kind:LeadKind)=>{void kind;return contactSchema;};
