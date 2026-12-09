export const swaggerSpec = {
  openapi: "3.0.0",
  info: { title: "API Auth JWT e RBAC", version: "1.0.0", description: "API com registo, hash bcrypt, login JWT, RBAC e Swagger" },
  components: {
    securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" } }
  },
  paths: {
    "/register": { post: { summary: "Regista utilizador", requestBody: { required: true, content: { "application/json": { schema: { type: "object", properties: { nome: { type: "string" }, email: { type: "string" }, senha: { type: "string" }, perfil: { type: "string", enum: ["comum", "admin"] } } } } } }, responses: { 201: { description: "Criado" }, 409: { description: "E-mail duplicado" } } } },
    "/login": { post: { summary: "Autentica e gera JWT", requestBody: { required: true, content: { "application/json": { schema: { type: "object", properties: { email: { type: "string" }, senha: { type: "string" } } } } } }, responses: { 200: { description: "Token JWT" }, 401: { description: "Credenciais invalidas" } } } },
    "/perfil": { get: { summary: "Consulta perfil autenticado", security: [{ bearerAuth: [] }], responses: { 200: { description: "Dados do perfil" }, 401: { description: "Nao autorizado" } } } },
    "/usuarios/{id}": { delete: { summary: "Remove utilizador (apenas admin)", security: [{ bearerAuth: [] }], parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }], responses: { 200: { description: "Removido" }, 403: { description: "Proibido (RBAC)" } } } }
  }
};
