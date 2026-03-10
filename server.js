require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const otps = {};

function gerarOTP() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

function emailValido(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

app.post("/gerar-otp", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      erro: "O e-mail é obrigatório!",
    });
  }
  if (!emailValido(email)) {
    return res.status(400).json({
      erro: "Por favor, insira um e-mail válido!",
    });
  }

  const otp = gerarOTP();

  otps[email] = {
    codigo: otp,
    expira: Date.now() + 300000,
  };

  res.json({
    mensagem: "OTP gerado com sucesso!",
    otp,
  });
});

app.get("/", (req, res) => {
  res.send(
    "API simples desenvolvida com Node.js e Express para geração e validação de OTP (One Time Password).",
  );
});

app.post("/validar-otp", (req, res) => {
  const { email, otp } = req.body;

  const registro = otps[email];

  if (!registro) {
    return res.status(400).json({
      erro: "OTP não encontrado.",
    });
  }
  if (Date.now() > registro.expira) {
    return res.status(400).json({
      erro: "OTP expirado.",
    });
  }
  if (registro.codigo !== otp) {
    return res.status(400).json({
      erro: "OTP inválido.",
    });
  }

  delete otps[email];

  res.json({
    mensagem: "OTP válido.",
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
