import {z} from 'zod';
// Single-line fields are copied verbatim into the plain-text body of the notification email, so control
// characters (CR/LF, tabs) are refused: they have no legitimate use in a name, company or phone and could
// forge extra lines in that body. The multi-line message keeps its newlines.
const singleLine=/^[^\u0000-\u001f\u007f]*$/;
const optionalText=(max:number)=>z.string().trim().max(max).regex(singleLine).optional().default('');
const base={locale:z.enum(['fr','en']).default('fr'),name:z.string().trim().min(2).max(120).regex(singleLine),email:z.email().max(254),company:optionalText(160),phone:optionalText(40),message:optionalText(3000),privacy:z.literal(true),marketingConsent:z.boolean().default(false),website:optionalText(200),submissionId:z.uuid().optional(),sourcePage:optionalText(300)};
export const contactSchema=z.object({...base,message:z.string().trim().min(10).max(3000)});
export type LeadKind='contact';
export const schemaFor=(kind:LeadKind)=>{void kind;return contactSchema;};
