import{l as a}from"./index-WjGj-HId.js";const i=(t,r,e,o)=>`
You are an expert AI Pair Programmer. 
Your task is to MODIFY the existing ${t} code based on the user's instruction.

**Current Code:**
\`\`\`${t}
${r}
\`\`\`

**User Instruction:**
"${e}"

${o?`**Context / Error:**
${o}
`:""}

**Requirements:**
1. Apply the requested changes MINIMALLY and SAFELY.
2. Maintain existing logic unless asked to change.
3. Ensure the code remains valid Dify node code (e.g. valid 'main' function).

**Output JSON:**
{
  "explanation": "Briefly explain what you changed.",
  "code": "The FULL updated code."
}
`,c=(t,r,e)=>`
You are an AI Debugging Expert.
Analyze the following runtime error in the ${t} code.

**Code:**
\`\`\`${t}
${r}
\`\`\`

**Error Log:**
${e}

**Task:**
1. Explain the root cause simply.
2. Suggest what the user needs to do (e.g., "Provide API response format").
3. If the fix is obvious, suggest "Fix Code".

**Output JSON:**
{
  "analysis": "Explanation of the error...",
  "suggestion": "What the user should do...",
  "suggestedAction": "Fix Code" | "Request Info" | "Manual Check"
}
`;class d{async refineCode(r,e,o,n){try{const s=i(r,e,o,n);return(await a.getProvider().generateStructuredContent(s,[],[])).result}catch(s){return console.error("[CodeRefinementService] Failed to refine code:",s),{explanation:"Sorry, I encountered an error while trying to update the code.",code:e}}}async analyzeError(r,e,o){try{const n=c(r,e,o);return(await a.getProvider().generateStructuredContent(n,[],[])).result}catch(n){return console.error("[CodeRefinementService] Failed to analyze error:",n),{analysis:"Unable to analyze error details.",suggestion:"Please check the error log manually."}}}}const g=new d;export{d as CodeRefinementService,g as codeRefinementService};
