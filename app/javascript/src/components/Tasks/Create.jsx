import React, { useState } from "react";

import tasksApi from "apis/tasks";
import { Container, PageTitle } from "components/commons";

import Form from "./Form";

const Create = ({ history }) => {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async event => {
    event.preventDefault();
    setLoading(true);
    try {
      await tasksApi.create({ title });
      setLoading(false);
      history.push("/dashboard");
    } catch (error) {
      logger.error(error);
      setLoading(false);
    }
  };

  return (
    <Container>
      <div className="mx-auto flex max-w-2xl flex-col gap-y-8">
        <div className="flex items-center gap-4">
          <button
            className="rounded-xl p-2 transition-colors hover:bg-gray-100"
            onClick={() => history.push("/dashboard")}
          >
            <i className="ri-arrow-left-line text-xl text-gray-600" />
          </button>
          <PageTitle title="Create New Task" />
        </div>
        <Form
          handleSubmit={handleSubmit}
          loading={loading}
          setTitle={setTitle}
          title={title}
        />
      </div>
    </Container>
  );
};

export default Create;
