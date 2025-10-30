import db from "../db.js";

/**
 * The function `getTasks` retrieves all tasks from a database table and sends them as a JSON response,
 * handling errors appropriately.
 * @param req - The `req` parameter in the `getTasks` function typically represents the HTTP request
 * object, which contains information about the incoming request from the client, such as headers,
 * parameters, body, etc. It is commonly used to access data sent by the client to the server. In this
 * context, it
 * @param res - The `res` parameter in the `getTasks` function is the response object that will be used
 * to send a response back to the client making the request. It is typically used to send data, status
 * codes, and other information back to the client. In the provided code snippet, `res`
 */
export const getTasks = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM tareas");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener las tareas" });
  }
};

/**
 * The function `getTask` retrieves a task from a database based on the provided ID and returns it as a
 * JSON response, handling errors appropriately.
 * @param req - The `req` parameter in the `getTask` function is typically an object representing the
 * HTTP request that the server receives. It contains information about the request made by the client,
 * such as the request headers, parameters, body, and more. In this specific function, `req.params` is
 * used
 * @param res - The `res` parameter in the `getTask` function is the response object that will be used
 * to send the response back to the client making the request. It is typically used to send HTTP
 * responses with data or error messages. In the provided code snippet, `res` is used to send JSON
 * @returns If the task with the specified `id` is found in the database, the task object is returned
 * in the response as JSON. If the task is not found (rows.length === 0), a 404 status with an error
 * message "Tarea no encontrada" is returned. If there is an error during the process, a 500 status
 * with an error message "Error al obtener la tarea
 */

export const getTask = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM tareas WHERE id = ?", [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener la tarea" });
  }
};

/**
 * The function `updateTask` updates a task in a database table based on the provided parameters.
 * @param req - The `req` parameter in the `updateTask` function is the request object that represents
 * the HTTP request. It contains information about the request made to the server, such as the
 * parameters, body, headers, and other details sent by the client. In this function, `req` is used to
 * @param res - The `res` parameter in the `updateTask` function is the response object that will be
 * used to send a response back to the client making the request. It is typically used to send HTTP
 * responses with status codes, headers, and data back to the client. In the provided code snippet, `
 * @returns The `updateTask` function returns a JSON response with a success message if the task was
 * updated successfully, or a JSON response with an error message if there was an issue updating the
 * task.
 */
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, done } = req.body;

    const [result] = await db.query(
      "UPDATE tareas SET title = ?, description = ?, done = ? WHERE id = ?",
      [title, description, done ?? false, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    res.json({ message: "Tarea actualizada correctamente" });
  } catch (error) {
    console.error("❌ Error en updateTask:", error);
    res.status(500).json({ error: "Error al actualizar la tarea" });
  }
};

/**
 * The function `createTask` is an asynchronous function that creates a new task in a database table
 * based on the provided title, description, and done status in the request body.
 * @param req - The `req` parameter in the `createTask` function is an object that represents the HTTP
 * request. It contains information about the request made by the client, such as the request body,
 * headers, parameters, and more. In this case, the `req.body` is being used to extract the
 * @param res - The `res` parameter in the `createTask` function is the response object that will be
 * sent back to the client making the request. It is used to send a response back to the client with
 * the result of creating a new task in this case. The `res.json()` method is used to
 */
export const createTask = async (req, res) => {
  try {
    const { title, description, done } = req.body;
    const [result] = await db.query(
      "INSERT INTO tareas (title, description) VALUES (?, ?)",
      [title, description, done]
    );

    res.json({
      id: result.insertId,
      title,
      description,
      done,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear la tarea" });
  }
};

/**
 * The function `deleteTask` is an asynchronous function that deletes a task from a database table
 * based on the provided ID and returns appropriate messages based on the outcome.
 * @param req - The `req` parameter in the `deleteTask` function is typically the request object
 * representing the HTTP request made to the server. It contains information about the request such as
 * the parameters, body, headers, and other details sent by the client.
 * @param res - The `res` parameter in the `deleteTask` function is the response object that will be
 * used to send a response back to the client making the request. It is typically used to send HTTP
 * responses with status codes, headers, and data. In the provided code snippet, `res` is used
 * @returns The `deleteTask` function is returning a JSON response. If the task with the specified `id`
 * is successfully deleted from the database, it will return a JSON object with a `message` key
 * indicating that the task was deleted successfully. If the task is not found (resulting in
 * `affectedRows` being 0), it will return a 404 status with a JSON object containing an `
 */
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query("DELETE FROM tareas WHERE id = ?", [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }
    
    res.json({ message: "Tarea eliminada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar la tarea" });
  }
};


export const updateTaskDone = async (req, res) => {
  try {
    const { id } = req.params;
    const { done } = req.body;

    const [result] = await db.query(
      "UPDATE tareas SET done = ? WHERE id = ?",
      [done, id]
    );

    if (result.affectedRows === 0)
      return res.status(404).json({ error: "Tarea no encontrada" });

    res.json({ message: "Estado de tarea actualizado correctamente", done });
  } catch (error) {
    console.error("❌ Error en updateTaskDone:", error);
    res.status(500).json({ error: "Error al actualizar el estado de la tarea" });
  }
};