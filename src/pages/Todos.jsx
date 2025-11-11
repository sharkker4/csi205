import { Form, Table, Badge, Button, Modal } from "react-bootstrap";
import { useEffect, useState, useRef } from "react";
import { fetchTodos } from "../data/todos.jsx";

const Todos = () => {
  const newIDRef = useRef();
  const newTitleRef = useRef();

  const [todosRaw, setTodosRaw] = useState([]);
  const [todos, setTodos] = useState([]);
  const [onlyWaiting, setOnlyWaiting] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [numPages, setNumPages] = useState(0);
  const [curPage, setCurPage] = useState(1);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const fetchedTodos = fetchTodos();
    setTodosRaw(fetchedTodos);
  }, []);

  const waitingClicked = (id) => {
    const updated = todosRaw.map((todo) =>
      todo.id === id ? { ...todo, completed: true } : todo
    );
    setTodosRaw(updated);
  };

  const deleteClicked = (id) => {
    const remainTodosRaw = todosRaw.filter((todo) => todo.id !== id);
    setTodosRaw(remainTodosRaw);
  };

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  const saveClicked = () => {
    const id = Number(newIDRef.current.value);
    const title = newTitleRef.current.value;

    if (title.trim() !== "") {
      setTodosRaw([
        ...todosRaw,
        { userId: 1, id, title, completed: false },
      ]);
    }

    newTitleRef.current.value = "";
    handleClose();
  };

  useEffect(() => {
    let filteredTodos = todosRaw;
    if (onlyWaiting) {
      filteredTodos = todosRaw.filter((todo) => !todo.completed);
    }

    const totalItems = filteredTodos.length;
    const newItemsPerPage = Number(itemsPerPage);
    const newNumPages = Math.ceil(totalItems / newItemsPerPage);
    setNumPages(newNumPages);

    if (curPage > newNumPages && newNumPages > 0) {
      setCurPage(newNumPages);
    } else if (curPage < 1 && newNumPages > 0) {
      setCurPage(1);
    }

    const startIndex = (curPage - 1) * newItemsPerPage;
    const endIndex = startIndex + newItemsPerPage;
    setTodos(filteredTodos.slice(startIndex, endIndex));
  }, [todosRaw, onlyWaiting, itemsPerPage, curPage]);

  return (
    <>
      {/* Modal Add */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add todo</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>ID:</Form.Label>
              <Form.Control
                value={
                  todosRaw.reduce((prev, todo) => (todo.id > prev ? todo.id : prev), -1) + 1
                }
                disabled
                ref={newIDRef}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Title:</Form.Label>
              <Form.Control
                placeholder="new todos here!!"
                autoFocus
                ref={newTitleRef}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={saveClicked}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Controls */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex align-items-center">
          <Form.Check
            type="switch"
            id="custom-switch"
            onChange={(e) => setOnlyWaiting(e.target.checked)}
          />
          Show only &nbsp;
          <Button variant="warning" size="sm">
            Waiting&nbsp;<i className="bi bi-clock-fill"></i>
          </Button>
        </div>

        <div className="d-flex gap-2">
          <Button variant="primary" onClick={handleShow}>
            <i className="bi bi-plus"></i> Add Todo
          </Button>

          <Form.Select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(e.target.value);
              setCurPage(1);
            }}
          >
            <option value={5}>5 items per page</option>
            <option value={10}>10 items per page</option>
            <option value={50}>50 items per page</option>
            <option value={100}>100 items per page</option>
          </Form.Select>
        </div>
      </div>

      {/* Table */}
      <Table striped bordered hover>
        <thead className="table-dark">
          <tr>
            <th className="text-center" style={{ width: "3rem" }}>ID</th>
            <th className="text-center">Title</th>
            <th className="text-end" style={{ width: "12rem" }}>Completed</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => (
            <tr key={todo.id}>
              <td className="text-center">
                <h5>
                  <Badge bg="secondary">{todo.id}</Badge>
                </h5>
              </td>
              <td>{todo.title}</td>
              <td className="text-end">
                {todo.completed ? (
                  <Badge bg="success" className="fs-6">Done</Badge>
                ) : (
                  <Button
                    variant="warning"
                    size="sm"
                    onClick={() => waitingClicked(todo.id)}
                  >
                    Waiting&nbsp;<i className="bi bi-clock"></i>
                  </Button>
                )}
                &nbsp;
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteClicked(todo.id)}
                >
                  <i className="bi bi-trash-fill"></i>
                </Button>
              </td>
            </tr>
          ))}
          {todos.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center">
                No items found.
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* Pagination */}
      <div className="text-center">
        <Button
          variant="outline-primary"
          onClick={() => setCurPage(1)}
          disabled={curPage === 1 || numPages === 0}
        >
          First
        </Button>
        &nbsp;
        <Button
          variant="outline-primary"
          onClick={() => setCurPage((p) => p - 1)}
          disabled={curPage === 1 || numPages === 0}
        >
          Previous
        </Button>
        &nbsp;
        <span>
          {curPage}&nbsp;/&nbsp;{numPages}
        </span>
        &nbsp;
        <Button
          variant="outline-primary"
          onClick={() => setCurPage((p) => p + 1)}
          disabled={curPage === numPages || numPages === 0}
        >
          Next
        </Button>
        &nbsp;
        <Button
          variant="outline-primary"
          onClick={() => setCurPage(numPages)}
          disabled={curPage === numPages || numPages === 0}
        >
          Last
        </Button>
      </div>
    </>
  );
};

export default Todos;
