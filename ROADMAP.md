# Roteiro de estudo

Lista de conceitos de API pra ir exercitando neste projeto, sem ORM, pra entender
o que acontece por baixo dos panos. Não precisa seguir a ordem à risca — mas
terminar o CRUD de `users` e depois criar `appointments` com relação pra `users`
é o caminho mais natural a partir de onde estamos.

## 1. Dados e persistência
- [x] Conexão com SQLite funcionando (`src/configs/database.config.ts`)
- [ ] CRUD completo de `users` (create, read um, read lista, update, delete)
- [ ] Paginação, filtros e ordenação (`?page=2&limit=10&sortBy=date`)
- [ ] Relacionamento `appointments` -> `users` (foreign key, joins, 1:N)
- [ ] Transações (operação composta tudo-ou-nada)
- [ ] Migrations formais (separar do `CREATE TABLE IF NOT EXISTS` solto no código)
- [ ] Soft delete vs. hard delete

## 2. Autenticação e autorização
- [ ] Cadastro/login com hash de senha (bcrypt)
- [ ] Sessão via JWT (gerar, validar, expirar, refresh token)
- [ ] Middleware de autorização (rota protegida, dono do recurso)
- [ ] Papéis/permissões (cliente vs. profissional vs. admin)

## 3. Validação e tratamento de erro
- [ ] Validação de payload de entrada
- [ ] Middleware de erro centralizado
- [ ] Status codes corretos (400, 401, 403, 404, 409, 422)

## 4. Arquivos e streaming
- [ ] Upload de arquivo (multipart/form-data)
- [ ] Download de arquivo
- [ ] Streaming de vídeo/áudio com `Range` requests

## 5. Concorrência (bem relevante pro domínio de agendamento)
- [ ] Evitar duplo agendamento no mesmo horário (lock otimista/pessimista, constraint de unicidade)
- [ ] Idempotência na criação de agendamento

## 6. Comunicação assíncrona
- [ ] Envio de e-mail (confirmação, lembrete)
- [ ] Filas/jobs em background
- [ ] WebSockets / tempo real

## 7. Infraestrutura da API
- [ ] Variáveis de ambiente por ambiente (`.env`)
- [ ] Rate limiting
- [ ] CORS restrito (hoje está `origin: "*"`, revisar pra produção)
- [ ] Logging estruturado
- [ ] Health check (`GET /health`)
- [ ] Versionamento de rota (`/v1/...`)

## 8. Testes e documentação
- [ ] Testes automatizados (jest já está instalado, falta usar)
- [ ] Documentação da API (Swagger/OpenAPI)
