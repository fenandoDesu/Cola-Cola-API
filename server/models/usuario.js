import mongoose from "mongoose";

const Schema = mongoose.Schema;
const UsuarioSchema = new Schema({
  nome: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  dataCadastro: {
    type: Date,
    required: true,
  },
  listaMotivos: [
    {
      type: Schema.Types.ObjectId,
      ref: "Motivo",
      required: false,
    },
  ],
  password: {
    type: String,
    required: true,
  },
});

export default mongoose.model("Usuario", UsuarioSchema);
