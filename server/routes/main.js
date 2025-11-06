import { Router } from "express";
const router = Router();
import bcrypt from "bcrypt";
import Usuario from "../models/usuario";
import Motivo from "../models/motivo";
import jwt from "jsonwebtoken"; // corrected import
const jwtSecret = process.env.JWT_SECRET; // ensure this is defined

// Middleware
const authMiddleware = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).redirect("/signin");
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(403).redirect("/signin");
  }
};

// Home route
router.get("/", (req, res) => {
  const locals = {
    title: "Coca Cola Zero",
    description: "Pesquisa de mercado sobre consumo de coca cola zero",
  };
  res.status(200).render("index", { locals });
});

// Insert user (utility function)
function insertUser() {
  Usuario.insertMany([
    {
      nome: "Fernando",
      email: "fernando.henrique.camargo@escola.pr.gov.br",
      dataCadastro: new Date(),
      listaMotivos: [],
    },
  ]);
}

// Create user
router.post("/users", async (req, res) => {
  const { nome, email, dataCadastro, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 15);

    const motivo = await Motivo.create({
      opcoesMelhores: null,
      gostoDiferente: null,
      motivosSaude: null,
      semDisponibilidade: null,
      outro: null,
    });

    const user = await Usuario.create({
      nome,
      email,
      dataCadastro,
      listaMotivos: [motivo._id],
      password: hashedPassword,
    });

    const token = jwt.sign({ userId: user._id }, jwtSecret);
    res.cookie("token", token, { httpOnly: true });

    return res.status(201).redirect("/profile");
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email já está em uso" });
    }
    return res.status(500).json({ message: "Erro interno no servidor" });
  }
});

// Update motivo
router.post("/update-motivo", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId;
    const user = await Usuario.findById(userId);

    if (!user || !user.listaMotivos.length) {
      return res.status(404).json({ message: "Motivo não encontrado para este usuário." });
    }

    const motivoId = user.listaMotivos[user.listaMotivos.length - 1];
    const motivo = await Motivo.findById(motivoId);

    if (!motivo) {
      return res.status(404).json({ message: "Motivo não encontrado." });
    }

    Object.assign(motivo, req.body);
    await motivo.save();

    return res.status(200).redirect("/page");
  } catch (error) {
    console.error("Erro ao atualizar motivos:", error);
    return res.status(500).json({ message: "Erro interno ao atualizar motivos" });
  }
});

// Delete user
router.delete("/user", authMiddleware, async (req, res) => {
  const userId = req.userId;

  try {
    const user = await Usuario.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    await Usuario.findByIdAndDelete(userId);
    return res.status(200).json({ message: "Usuário deletado com sucesso" });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao deletar usuário" });
  }
});

// Tabela route
router.get("/tabela", async (req, res) => {
  try {
    const motivos = await Motivo.find();
    const locals = {
      title: "Coca Cola Zero",
      description: "Pesquisa de mercado sobre consumo de coca cola zero",
    };
    res.status(200).render("index", { locals, motivos });
  } catch (error) {
    res.status(500).json({ message: "Erro ao carregar motivos" });
  }
});

export default router;