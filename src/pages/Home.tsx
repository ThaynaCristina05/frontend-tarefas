import { useEffect, useState } from "react";
import { api } from "../services/api";

interface Task {
  _id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
}

export default function Home() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("media");
  const [status, setStatus] = useState("pendente");

  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingId, setEditingId] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  async function loadTasks() {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  function editTask(task: Task) {
    setEditingId(task._id);

    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setStatus(task.status);

    setIsEditing(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function deleteTask(id: string) {
    const confirmar = window.confirm(
      "Deseja realmente excluir esta tarefa?"
    );

    if (!confirmar) return;

    try {
      await api.delete(`/tasks/${id}`);

      alert("Tarefa removida com sucesso!");

      loadTasks();
    } catch (error) {
      console.log(error);
      alert("Erro ao remover tarefa");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      if (isEditing) {
        await api.put(`/tasks/${editingId}`, {
          title,
          description,
          priority,
          status,
        });

        alert("Tarefa atualizada com sucesso!");

        setEditingId("");
        setIsEditing(false);
      } else {
        await api.post("/tasks", {
          title,
          description,
          priority,
          status,
        });

        alert("Tarefa cadastrada com sucesso!");
      }

      setTitle("");
      setDescription("");
      setPriority("media");
      setStatus("pendente");

      loadTasks();
    } catch (error) {
      console.log(error);
      alert("Erro ao salvar tarefa");
    }
  }

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h1 className="text-center mb-4">
          Sistema de Gerenciamento de Tarefas
        </h1>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">
              Título
            </label>

            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Descrição
            </label>

            <textarea
              className="form-control"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="row">

            <div className="col-md-6 mb-3">

              <label className="form-label">
                Prioridade
              </label>

              <select
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="baixa">Baixa</option>
                <option value="media">Média</option>
                <option value="alta">Alta</option>
              </select>

            </div>

            <div className="col-md-6 mb-3">

              <label className="form-label">
                Status
              </label>

              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="pendente">Pendente</option>
                <option value="andamento">Em andamento</option>
                <option value="concluida">Concluída</option>
              </select>

            </div>

          </div>

          <button
            type="submit"
            className={`btn w-100 ${
              isEditing
                ? "btn-warning"
                : "btn-primary"
            }`}
          >
            {isEditing
              ? "Atualizar Tarefa"
              : "Salvar Tarefa"}
          </button>

        </form>

        <hr className="my-4" />

        <h3>Tarefas Cadastradas</h3>

        <div className="row">

          {tasks.length === 0 && (
            <p className="text-muted">
              Nenhuma tarefa cadastrada.
            </p>
          )}

          {tasks.map((task) => (

            <div
              className="col-md-6 mt-3"
              key={task._id}
            >

              <div className="card shadow-sm h-100">

                <div className="card-body">

                  <h5>{task.title}</h5>

                  <p>{task.description}</p>

                  <p>
                    <strong>Prioridade:</strong>{" "}
                    <span
                      className={`badge ${
                        task.priority === "alta"
                          ? "bg-danger"
                          : task.priority === "media"
                          ? "bg-warning text-dark"
                          : "bg-success"
                      }`}
                    >
                      {task.priority === "alta"
                        ? "Alta"
                        : task.priority === "media"
                        ? "Média"
                        : "Baixa"}
                    </span>
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={`badge ${
                        task.status === "concluida"
                          ? "bg-success"
                          : task.status === "andamento"
                          ? "bg-primary"
                          : "bg-secondary"
                      }`}
                    >
                      {task.status === "concluida"
                        ? "Concluída"
                        : task.status === "andamento"
                        ? "Em andamento"
                        : "Pendente"}
                    </span>
                  </p>

                  <button
                    className="btn btn-warning me-2"
                    onClick={() => editTask(task)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => deleteTask(task._id)}
                  >
                    Excluir
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}