import React from "react";
import EditTask from "./EditTask";
import DeleteTask from "./DeleteTask";
import DoneTask from "./DoneTask";

const TodoModel = ({ task }) => {
  return (
    <div className="d-flex justify-content-between align-items-center border p-3 rounded bg-white ">
      <div>
        <h6>{task.title}</h6>
        <h4>{task.description}</h4>
      </div>
      <div className="d-flex align-items-center gap-2">
        <DoneTask task={task} />
        <EditTask />
        <DeleteTask task={task} />
      </div>
    </div>
  );
};

export default TodoModel;
