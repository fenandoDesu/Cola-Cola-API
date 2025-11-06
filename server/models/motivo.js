import mongoose from "mongoose";

const Schema = mongoose.Schema;
const MotivoSchema = new Schema({
  opcoesMelhores: {
    type: Boolean,
    required: false,
  },
  gostoDiferente: {
    type: Boolean,
    required: false,
  },
  motivosSaude: {
    type: Boolean,
    required: false,
  },
  semDisponibilidade: {
    type: Boolean,
    required: false,
  },
  outro: {
    type: String,
    required: false,
  },
}); 

export default mongoose.model("Motivo", MotivoSchema);
