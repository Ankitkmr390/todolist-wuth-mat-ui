import { useMemo, useState, KeyboardEvent } from 'react';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Button,
  Checkbox,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  TextField,
  Typography,
  Paper,
} from '@mui/material';
import { Todo } from '../types';

function createTodo(text: string): Todo {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false,
  };
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos]
  );

  const startEdit = (todo: Todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditText('');
  };

  const updateTodo = (id: string) => {
    const trimmed = editText.trim();
    if (!trimmed) return;
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo))
    );
    cancelEdit();
  };

  const handleEditKeyDown = (event: KeyboardEvent<HTMLElement>, id: string) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      updateTodo(id);
    }
    if (event.key === 'Escape') {
      cancelEdit();
    }
  };

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((current) => [createTodo(trimmed), ...current]);
    setText('');
  };

  const toggleTodo = (id: string) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const removeTodo = (id: string) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((current) => current.filter((todo) => !todo.completed));
  };

  const clearAll = () => setTodos([]);

  return (
    <Paper elevation={8} sx={{ p: 3, width: '100%', maxWidth: 760, mx: 'auto', bgcolor: 'background.paper', borderRadius: 3, boxShadow: '0 20px 45px rgba(92, 106, 196, 0.12)' }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'primary.main' }}>
            Responsive Todo List
          </Typography>
          <Typography color="text.secondary">
            Built with React, TypeScript, and Material UI.
          </Typography>
        </Box>

        <Box component="form" onSubmit={(event) => { event.preventDefault(); addTodo(); }}>
          <TextField
            fullWidth
            placeholder="Add a new task"
            value={text}
            onChange={(event) => setText(event.target.value)}
            sx={{ bgcolor: '#f7f8ff', borderRadius: 2 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton color="primary" onClick={addTodo} aria-label="add task">
                    <AddIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems="center">
          <Typography>{todos.length} task{todos.length === 1 ? '' : 's'}</Typography>
          <Typography color="text.secondary">{completedCount} completed</Typography>
        </Stack>

        <List sx={{ width: '100%', bgcolor: '#f8f9ff', borderRadius: 2, p: 1 }}>
          {todos.length === 0 ? (
            <ListItem>
              <ListItemText primary="No tasks yet. Add one to get started." />
            </ListItem>
          ) : (
            todos.map((todo) => (
              <ListItem
                key={todo.id}
                secondaryAction={
                  <Stack direction="row" spacing={1}>
                    {editId === todo.id ? (
                      <>
                        <IconButton edge="end" aria-label="save" onClick={() => updateTodo(todo.id)} color="primary">
                          <CheckCircleIcon />
                        </IconButton>
                        <IconButton edge="end" aria-label="cancel" onClick={cancelEdit}>
                          <CloseIcon />
                        </IconButton>
                      </>
                    ) : (
                      <>
                        <IconButton edge="end" aria-label="edit" onClick={() => startEdit(todo)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton edge="end" aria-label="delete" onClick={() => removeTodo(todo.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </>
                    )}
                  </Stack>
                }
                disablePadding
                sx={{ mb: 1, bgcolor: todo.completed ? '#e6e8ff' : '#ffffff', borderRadius: 2 }}
              >
                <ListItemButton sx={{ borderRadius: 2 }}>
                  <ListItemIcon>
                    <Checkbox edge="start" checked={todo.completed} tabIndex={-1} disableRipple color="primary" onChange={() => toggleTodo(todo.id)} />
                  </ListItemIcon>
                  {editId === todo.id ? (
                    <TextField
                      fullWidth
                      value={editText}
                      onChange={(event) => setEditText(event.target.value)}
                      onKeyDown={(event) => handleEditKeyDown(event, todo.id)}
                      variant="standard"
                      autoFocus
                      InputProps={{
                        sx: { fontSize: '1rem', color: 'text.primary' },
                      }}
                    />
                  ) : (
                    <ListItemText
                      primary={todo.text}
                      sx={{
                        textDecoration: todo.completed ? 'line-through' : 'none',
                        color: todo.completed ? 'text.disabled' : 'text.primary',
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            ))
          )}
        </List>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="flex-end">
          <Button
            variant="outlined"
            color="secondary"
            onClick={clearCompleted}
            disabled={!completedCount}
            startIcon={<CheckCircleIcon />}
            sx={{ borderColor: '#f48fb1', color: '#ad1457' }}
          >
            Clear completed
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={clearAll}
            disabled={!todos.length}
            sx={{ bgcolor: '#5c6ac4', '&:hover': { bgcolor: '#4c54b1' } }}
          >
            Clear all
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
