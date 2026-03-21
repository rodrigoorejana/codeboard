import * as React from "react";
import { Container, Button, TextField } from "@mui/material";
import { Titulo } from "../components/styles";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";

const Tasks = () => {
  const [tasks, setTasks] = React.useState([
    { id: 1, title: "Learn React Hooks", completed: false },
    { id: 2, title: "Read a book", completed: false },
    { id: 3, title: "Study japanese", completed: false },
  ]);

  const [newTask, setNewTask] = React.useState("");
  const [showInput, setShowInput] = React.useState(false);

  const [editingId, setEditingId] = React.useState(null);
  const [editingText, setEditingText] = React.useState("");

  function addTask() {
    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask,
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
    setShowInput(false);
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function toggleTask(id) {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function startEdit(task) {
    setEditingId(task.id);
    setEditingText(task.title);
  }

  function saveEdit(id) {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, title: editingText }
          : task
      )
    );

    setEditingId(null);
    setEditingText("");
  }

  return (
    <Container maxWidth="sm">
      <Titulo>Tasks</Titulo>

      {/* BOTÃO NEW TASK */}
      <Button
        variant="contained"
        sx={{ mb: 2 }}
        onClick={() => setShowInput(!showInput)}
      >
        New Task
      </Button>

      {/* INPUT CONDICIONAL */}
      {showInput && (
        <div style={{ marginBottom: 20 }}>
          <TextField
            fullWidth
            label="Task name"
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
          />
          <Button
            variant="contained"
            sx={{ mt: 1 }}
            onClick={addTask}
          >
            Add
          </Button>
        </div>
      )}

      {/* LISTA */}
      <List sx={{ width: "100%", bgcolor: "background.paper" }}>
        {tasks.map(task => (
          <ListItem
            key={task.id}
            secondaryAction={
              <>
                {editingId === task.id ? (
                  <IconButton onClick={() => saveEdit(task.id)}>
                    <SaveIcon />
                  </IconButton>
                ) : (
                  <IconButton onClick={() => startEdit(task)}>
                    <EditIcon />
                  </IconButton>
                )}

                <IconButton onClick={() => deleteTask(task.id)}>
                  <DeleteIcon />
                </IconButton>
              </>
            }
            disablePadding
          >
            <ListItemButton
              onClick={() => toggleTask(task.id)}
              dense
            >
              <ListItemIcon>
                <Checkbox
                  edge="start"
                  checked={task.completed}
                  tabIndex={-1}
                  disableRipple
                />
              </ListItemIcon>

              {editingId === task.id ? (
                <TextField
                  value={editingText}
                  onChange={e => setEditingText(e.target.value)}
                  size="small"
                />
              ) : (
                <ListItemText
                  primary={task.title}
                  sx={{
                    textDecoration: task.completed
                      ? "line-through"
                      : "none",
                    opacity: task.completed ? 0.6 : 1,
                  }}
                />
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Container>
  );
};

export default Tasks;