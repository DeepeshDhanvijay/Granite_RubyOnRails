import React, { useState, useEffect } from "react";

import tasksApi from "apis/tasks";
import { PageLoader, PageTitle, Container } from "components/commons";
import Table from "components/Tasks/Table";
import { isNil, isEmpty, either } from "ramda";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const {
        data: { tasks },
      } = await tasksApi.fetch();
      setTasks(tasks);
      setLoading(false);
    } catch (error) {
      logger.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen">
        <PageLoader />
      </div>
    );
  }

  if (either(isNil, isEmpty)(tasks)) {
    return (
      <Container>
        <div className="glass-card p-12 text-center">
          <div className="mb-4 text-6xl">🎉</div>
          <h1 className="mb-2 text-2xl font-bold text-gray-800">All Clear!</h1>
          <p className="text-gray-600">
            You have not created or been assigned any tasks
          </p>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="flex flex-col gap-y-6">
        <div className="flex items-center justify-between">
          <PageTitle title="My Tasks" />
          <div className="glass-card px-4 py-2">
            <span className="text-sm font-semibold text-gray-600">
              {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
            </span>
          </div>
        </div>
        <Table data={tasks} />
      </div>
    </Container>
  );
};

export default Dashboard;
