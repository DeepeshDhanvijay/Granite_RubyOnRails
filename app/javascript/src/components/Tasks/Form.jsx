import React from "react";

import { Input, Button } from "components/commons";

const Form = ({ type = "create", title, setTitle, loading, handleSubmit }) => (
  <form className="glass-card space-y-6 p-8" onSubmit={handleSubmit}>
    <Input
      label="Task Title"
      placeholder="Enter your task (Max 50 characters)"
      value={title}
      onChange={e => setTitle(e.target.value.slice(0, 50))}
    />
    <div className="flex items-center justify-between pt-4">
      <span className="text-sm text-gray-500">
        {title.length}/50 characters
      </span>
      <Button
        buttonText={type === "create" ? "Create Task" : "Update Task"}
        icon="add-line"
        loading={loading}
        type="submit"
      />
    </div>
  </form>
);

export default Form;
