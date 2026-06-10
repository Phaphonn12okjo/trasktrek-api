import mongoose from "mongoose";

const todosSchema = new mongoose.Schema({
  task: { type: String, required: true },
  status: { type: String, enum: ["todo", "doing", "done"], default: "todo" },
  tags: { type: [String] },
});

const Todo = mongoose.model("Todo", todosSchema);

export default Todo;
