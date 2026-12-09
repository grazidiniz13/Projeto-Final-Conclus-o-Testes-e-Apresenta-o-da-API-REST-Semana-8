[readme.md](https://github.com/user-attachments/files/36076135/readme.md)
# API REST com Autenticação JWT e Controle de Acesso (RBAC)

API desenvolvida em **Node.js (ES Modules)** e **Express** com hash de senhas via **Bcrypt**, autenticação via **JWT (JSON Web Token)**, controle de acesso baseado em perfis (**RBAC**) e documentação interativa com **Swagger**.

## Deploy e Documentação Online

* **URL da API em produção:** `https://projeto-final-conclus-o-testes-e.onrender.com`
* **Documentação Swagger UI:** `https://projeto-final-conclus-o-testes-e.onrender.com/api-docs`

> **Nota sobre instância gratuita:** No plano gratuito do Render, a primeira requisição após um período de inatividade pode demorar cerca de 50 segundos ou mais para responder.

## Tecnologias Utilizadas

* **Node.js** (ES Modules)
* **Express**
* **Bcrypt** (hash e validação de senhas)
* **JSON Web Token (JWT)** (autenticação stateless)
* **Swagger UI** (documentação interativa da API)

## Como Executar Localmente

1. Clone o repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/grazidiniz13/Projeto-Final-Conclus-o-Testes-e-Apresenta-o-da-API-REST-Semana-8.git
cd Projeto-Final-Conclus-o-Testes-e-Apresenta-o-da-API-REST-Semana-8
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente (crie um arquivo `.env` na raiz ou defina no ambiente):

```env
JWT_SECRET=sua_chave_secreta_aqui
JWT_EXPIRES_IN=1h
PORT=3000
```

4. Inicie o servidor:

```bash
npm start
```

5. Acesse o Swagger local em `http://localhost:3000/api-docs` (ou na porta configurada).

## Cenários Testados e Evidências

A documentação de testes e as capturas de tela ficam organizadas em `docs/`:

* `docs/colecao-api.json` — Coleção exportada do Postman com os cenários de sucesso e erro.
* `docs/api-tests.http` — Arquivo de requisições HTTP.
* `docs/evidencias/` — Prints comprovando os retornos `201`, `200`, `400`, `401`, `403` e `404`.

### Resumo dos Códigos HTTP Validados

* **`201 Created`**: Cadastro de usuário (`POST /register`).
* **`200 OK`**: Autenticação (`POST /login`) e consulta de dados autenticados (`GET /perfil`).
* **`400 Bad Request`**: Envio de dados inválidos ou incompletos.
* **`401 Unauthorized`**: Tentativa de acesso a rota protegida sem token JWT válido.
* **`403 Forbidden`**: Usuário autenticado sem permissão do perfil (`role`/`perfil`) exigido para a operação.
* **`404 Not Found`**: Recurso ou registro inexistente.

## Reflexão Final

Durante o desenvolvimento, os testes e o deploy desta API, consolidei na prática como funciona a segurança de aplicações REST modernas usando autenticação baseada em tokens JWT e autorização por perfis (RBAC). Separar a verificação de identidade (quem é o usuário, via token válido) da verificação de permissão (o que esse usuário pode fazer, conforme seu perfil) torna as regras de acesso mais claras e seguras, além de exigir cuidado com o armazenamento seguro de senhas com Bcrypt e com o gerenciamento de variáveis de ambiente como `JWT_SECRET`.

A documentação interativa com Swagger e os testes cobrindo tanto respostas de sucesso (`200`, `201`) quanto falhas esperadas (`400`, `401`, `403`, `404`) facilitaram a validação das rotas e a reprodução dos cenários de avaliação. Por fim, o deploy no Render reforçou a importância de alinhar o `package.json` (`"type": "module"` e script `"start"`), os comandos de build/start, as variáveis de ambiente e o comportamento de instâncias gratuitas em produção.

## Enviar para o GitHub

```powershell
git add README.md docs/
git commit -m "docs: atualiza README com URL de producao, Swagger e reflexao"
git push origin main
```
