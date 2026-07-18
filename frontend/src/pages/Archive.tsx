import React, { useState } from "react";
import { Typography, Flex, Empty } from "antd";

import type { Task } from "../types/Task";
import TaskEditor from "../components/TaskEditor";
import TaskView from "../components/TaskView";
import TaskCard from "../components/TaskCard";
import { text } from "../utils/language";

interface CardSettings {
  backgroundColor: string;
  padding: number;
  titleSize: number;
  descriptionSize: number;
  titleColor: string;
  textColor: string;
  tagColor: string;
  backgroundImage?: string;
  backgroundOpacity?: number;
  backgroundSize?: string;
  backgroundPosition?: string;
  fontFamily?: string;
}

interface Props {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  returnTask: (task: Task) => void;
  cardSettings: CardSettings;
  language: keyof typeof text;
}

const Archive: React.FC<Props> = ({
  tasks,
  setTasks,
  returnTask,
  cardSettings,
  language,
}) => {
  const t = text[language];

  const [showEditor, setShowEditor] = useState(false);
  const [showView, setShowView] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const archived = tasks.filter((t) => t.status !== "active");

  const saveTask = (task: Task) => {
    setTasks((prev) => prev.map((t) => (t.id === task.id ? task : t)));
    setShowEditor(false);
    setEditingTask(null);
  };

  const deleteTask = (task: Task) => {
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
  };

  return (
    <div style={{ padding: 20 }}>
      <Typography.Title level={2}>
        {t.archiveTitle}
      </Typography.Title>

      {archived.length === 0 ? (
        <Empty
          description={t.archiveEmpty}
        />
      ) : (
        <Flex gap={10} wrap>
          {archived.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onView={(task) => {
                setEditingTask(task);
                setShowView(true);
              }}
              onDelete={deleteTask}
              onReturn={returnTask}
              cardSettings={cardSettings}
              mode="archive"
              language={language}
            />
          ))}
        </Flex>
      )}

      {showEditor && (
        <TaskEditor
          editingTask={editingTask}
          onSave={saveTask}
          onCancel={() => setShowEditor(false)}
          cardSettings={cardSettings}
          language={language}
        />
      )}

      {showView && editingTask && (
        <TaskView
          language={language}

          task={editingTask}
          onClose={() => setShowView(false)}
        />
      )}
    </div>
  );
};

export default Archive;