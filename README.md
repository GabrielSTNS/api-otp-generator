# OTP Generator API 🔐

API simples desenvolvida com **Node.js** e **Express** para geração e validação de **OTP (One Time Password)**.

O projeto simula um fluxo básico de verificação utilizado em sistemas de autenticação, onde um código temporário é gerado e validado para confirmar a identidade do usuário.

---

# 🚀 Tecnologias utilizadas

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Nodemon](https://img.shields.io/badge/Nodemon-76D04B?style=for-the-badge&logo=nodemon&logoColor=white)

💡 Dica final de portfólio:

---

# 📂 Estrutura do projeto

```
otp-api
│
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
├── server.js
```

---

# ⚙️ Instalação

Clone o repositório:

```bash
git clone https://github.com/GabrielSTNS/api-otp-generator
```

Entre na pasta do projeto:

```bash
cd api-otp-generator
```

Instale as dependências:

```bash
npm install
```

---

## ▶️ Executando o projeto

### Modo desenvolvimento

Para rodar o projeto em modo desenvolvimento utilize:

```bash
npm run dev
```

Esse comando utiliza o **nodemon**, que reinicia automaticamente o servidor sempre que houver alterações no código.

---

### Modo produção

Também é possível rodar o projeto diretamente com Node.js:

```bash
node server.js
```

---

Após iniciar o servidor, a API estará disponível em:

```
http://localhost:3000
```

---

# 📌 Rotas da API

## GET /

Rota inicial que retorna uma descrição simples da API.

### Exemplo de resposta

```
API simples desenvolvida com Node.js e Express para geração e validação de OTP (One Time Password).
```

---

# 🔑 Gerar OTP

## POST /gerar-otp

Gera um OTP de 4 dígitos para um email válido.

### Body da requisição

```json
{
  "email": "usuario@email.com"
}
```

### Resposta de sucesso

```json
{
  "mensagem": "OTP gerado com sucesso!",
  "otp": "4821"
}
```

---

# ✅ Validar OTP

## POST /validar-otp

Valida o OTP gerado anteriormente.

### Body da requisição

```json
{
  "email": "usuario@email.com",
  "otp": "4821"
}
```

### Resposta de sucesso

```json
{
  "mensagem": "OTP válido."
}
```

---

# ❌ Possíveis erros

### Email obrigatório

```json
{
  "erro": "O e-mail é obrigatório!"
}
```

### Email inválido

```json
{
  "erro": "Por favor, insira um e-mail válido!"
}
```

### OTP não encontrado

```json
{
  "erro": "OTP não encontrado."
}
```

### OTP expirado

```json
{
  "erro": "OTP expirado."
}
```

### OTP inválido

```json
{
  "erro": "OTP inválido."
}
```

---

# ⏱ Expiração do OTP

O OTP gerado possui validade de **5 minutos**.

Após esse tempo, o código será considerado expirado e será necessário gerar um novo OTP.

---

# 🧪 Testando a API

Você pode testar a API utilizando ferramentas como:

- Postman
- Insomnia
- Thunder Client (VSCode)

### Fluxo de teste

1. Enviar requisição `POST /gerar-otp`
2. Copiar o OTP retornado
3. Enviar requisição `POST /validar-otp` com o email e o OTP

---

# ⚠️ Observação

Neste projeto o OTP é retornado diretamente na resposta apenas para fins de teste.

Em aplicações reais o OTP normalmente é enviado via:

- Email
- SMS
- Aplicativos autenticadores

---

# 👨‍💻 Autor

Desenvolvido por **Gabriel Santana**.
