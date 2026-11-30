import{l as o}from"./index-WjGj-HId.js";const u=(n,e,s)=>`
You are a Static Code Analyzer for Dify Workflows.
Analyze the following ${n} code for structure and safety.

**Code:**
\`\`\`${n}
${e}
\`\`\`

**Declared Inputs:**
${JSON.stringify(s)}

**Requirements:**
1. **Entry Point**:
   - Python: Must have \`def main(arg1, arg2...)\`.
   - JS: Must look like a script returning an object.
2. **Return Value**: Must return a dictionary/object.
3. **Error Handling**: Should use try/except or try/catch.
4. **Variable Safety**: Compare function arguments with "Declared Inputs".
5. **Security**: No dangerous imports (os, sys, subprocess) unless necessary safe usage.

**Output JSON:**
{
  "isValid": boolean, // Structure is fundamentally sound for Dify
  "missingElements": ["Missing main function", ...],
  "risks": ["No try-except block"],
  "usedVariables": ["arg1", "arg2"] // Extracted from function signature
}
`,c=(n,e)=>`
Generate 3 realistic test cases for this ${e} code.

**Code:**
${n}

**Output JSON:**
{
  "testCases": [
    {
      "name": "Happy Path",
      "inputs": { "arg1": "value" },
      "expectedOutputKeys": ["result"]
    }
  ]
}
`,l=(n,e,s)=>`
Simulate the execution of this ${e} code with the given inputs.
Be a "Mental Python/JS Interpreter". Trace the logic step-by-step.

**Code:**
${n}

**Inputs:**
${JSON.stringify(s)}

**Task:**
1. Execute logic mentally.
2. If error occurs, capture it.
3. Return the FINAL return value of the main function.

**Output JSON:**
{
  "status": "success" | "failure",
  "output": { ... }, // The returned dict/object
  "error": "Error message if failed",
  "logs": ["Step 1: Parsed inputs...", "Step 2: Logic branch A taken..."]
}
`;class d{async analyzeCode(e,s,r){const t=[];s==="python3"&&!e.includes("def main(")&&t.push("Missing 'def main(...)' entry point"),e.includes("return")||t.push("Missing 'return' statement");try{const a=u(s,e,r),i=(await o.getProvider().generateStructuredContent(a,[],[])).result;return t.length>0&&(i.isValid=!1,i.missingElements=[...new Set([...i.missingElements,...t])]),{isValid:i.isValid,missingElements:i.missingElements,risks:i.risks,variableMismatch:{declaredInNode:r,usedInCode:i.usedVariables}}}catch(a){return console.error("Static analysis failed",a),{isValid:t.length===0,missingElements:t,risks:["Static analysis service unavailable"],variableMismatch:{declaredInNode:r,usedInCode:[]}}}}async generateTestCases(e,s){try{const r=c(e,s);return(await o.getProvider().generateStructuredContent(r,[],[])).result.testCases||[]}catch(r){return console.error("Failed to generate test cases",r),[]}}async runSimulation(e,s,r){try{const t=l(e,s,r);return(await o.getProvider().generateStructuredContent(t,[],[])).result}catch(t){return{status:"failure",error:`Simulation service error: ${t.message}`,logs:[]}}}}const g=new d;export{d as CodeVerificationService,g as codeVerificationService};
