import mongoose from "mongoose";

const Schema = mongoose.Schema;
const TabelaSchema = new Schema({
  listaMotivos: [
    {
      type: Schema.Types.ObjectId,
      ref: "Motivo",
      required: true,
    },
  ],
  maiorMotivo: {
    type: Schema.Types.ObjectId,
    ref: "Motivo",
    required: true,
  },
  menorMotivo: {
    type: Schema.Types.ObjectId,
    ref: "Motivo",
    required: true,
  },
});

export default mongoose.model("Tabela", TabelaSchema);
