import React, { useState } from "react";
import { Button, Card, Flex, Empty } from "antd";
import { PlusOutlined } from "@ant-design/icons";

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
  cardSettings: CardSettings; // настройки карточки(заметки)
  language: keyof typeof text;
}

const Dashboard: React.FC<Props> = ({ tasks, setTasks, cardSettings,language }) => {
  const [showEditor, setShowEditor] = useState(false);
  const [showView, setShowView] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // сохранение
  const saveTask = (task: Task) => {
    if (tasks.some(t => t.id === task.id)) {
      setTasks(prev => prev.map(t => t.id === task.id ? task : t));
    } else {
      setTasks(prev => [task,...prev]);
    }
    setShowEditor(false);
    setEditingTask(null);
  };

  // удаление
  const deleteTask = (task: Task) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, status: "deleted", deletedAt: new Date().toISOString() } : t
      )
    );
  };

  // завершение
  const completeTask = (task: Task) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, status: "completed", completedAt: new Date().toISOString() } : t
      )
    );
  };

  // возврат из архива
  const returnTask = (task: Task) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, status: "active", updatedAt: new Date().toISOString() } : t
      )
    );
  };

  // активные задачи
  const current = tasks.filter(t => t.status === "active");

  return (
  <Flex
    gap={20}
    style={{
      padding: 20,
      alignItems: "flex-start",
    }}
  >
    <Card
      hoverable
      style={{
        width: 200,
        height: 200,
        border: "2px dashed #4CAF50",
      }}
      styles={{
        body: {
          height: "100%",
          padding: 0,
        },
      }}
      onClick={() => {
        setEditingTask(null);
        setShowEditor(true);
      }}
    >
      <Flex
        justify="center"
        align="center"
        style={{
          height: "100%",
          cursor: "pointer",
        }}
      >
        <Button
          type="text"
          icon={<PlusOutlined />}
          style={{
            fontSize: 48,
            color: "#4CAF50",
            width: "100%",
            height: "100%",
          }}
        />
      </Flex>
    </Card>

    <Flex
      vertical
      gap={12}
      style={{
        flex: 1,
      }}
    >
      {current.length === 0 ? (
        <Empty
          description="Нет активных задач"
        />
      ) : (
        current.map((t: Task) => (
          <TaskCard
          language={language}
            key={t.id}
            task={t}
            onView={(task: Task) => {
              setEditingTask(task);
              setShowView(true);
            }}
            onEdit={(task: Task) => {
              setEditingTask(task);
              setShowEditor(true);
            }}
            onDelete={deleteTask}
            onComplete={completeTask}
            onReturn={returnTask}
            cardSettings={cardSettings}
            mode="dashboard"
          />
        ))
      )}
    </Flex>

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
        task={editingTask}
        onClose={() => setShowView(false)}
          language={language}

      />
    )}
  </Flex>
);
};

export default Dashboard;
