import{l as n}from"./index-WjGj-HId.js";const a=(i,e)=>`
You are a **Dify Tool Architect**.
Your goal is to convert the provided ${i==="openapi"?"OpenAPI Specification":"Python Function"} into a standardized **Dify Tool Definition**.

**Input Content:**
${e}

**Task:**
1. Extract metadata (name, description, author).
2. analyze input parameters carefully.
3. Define the tool structure strictly.

**Output JSON Schema:**
{
  "identity": {
    "author": "User (or inferred)",
    "name": "tool_name_snake_case",
    "label": "Human Readable Label",
    "description": "Short description for UI",
    "icon": "emoji or svg name"
  },
  "description": {
    "human": "Detailed description for users",
    "llm": "Instruction for the LLM on when/how to use this tool"
  },
  "parameters": [
    {
      "name": "param_name",
      "type": "string" | "number" | "boolean" | "select",
      "description": "Description of param",
      "required": true | false,
      "default": null,
      "options": [] // for select type
    }
  ]
}
`;class s{async generateToolDefinition(e,t){try{const r=a(t,e);return(await n.getProvider().generateStructuredContent(r,[],[])).result}catch(r){return console.error("[ToolBuilderService] Failed to generate tool definition:",r),null}}createToolNode(e){return{id:`tool_${Date.now()}`,type:"tool",label:e.identity.label,description:e.description.human,isVerified:!0,initial_configuration:JSON.stringify({provider_id:e.identity.name,provider_type:"api",tool_name:e.identity.name,tool_configurations:e.parameters.reduce((t,r)=>(r.required&&(t[r.name]=`{{${r.name}}}`),t),{})},null,2),data:{definition:e}}}validateToolDefinition(e){var r,o;const t=[];return(r=e.identity)!=null&&r.name||t.push("Missing tool name"),(o=e.description)!=null&&o.llm||t.push("Missing LLM description"),Array.isArray(e.parameters)||t.push("Parameters must be an array"),{valid:t.length===0,errors:t}}}const u=new s;export{s as ToolBuilderService,u as toolBuilderService};
