import React from "react";
import { Modal, Typography, Button, Flex, Tag } from "antd";
import type { Task } from "../types/Task";
import { text } from "../utils/language";

interface Props {
  task: Task;
  onClose: () => void;
  language: keyof typeof text;
}

const TaskView: React.FC<Props> = ({
  task,
  onClose,
  language,
}) => {
  const t = text[language];

  return (
    <Modal
      open
      onCancel={onClose}
      footer={null}
      centered
      width={420}
      title={
        <Typography.Title
          level={4}
          style={{ margin: 0 }}
        >
          {t.viewTask}
        </Typography.Title>
      }
    >
      <Flex vertical gap={12}>
        <Typography.Text>
          <strong>{t.titleField}:</strong> {task.title}
        </Typography.Text>

        <Typography.Text>
          <strong>{t.descriptionField}:</strong> {task.description}
        </Typography.Text>

        {task.tags.length > 0 && (
          <div>
            <Typography.Text strong>
              {t.tagsField}:
            </Typography.Text>

            <br />

            <Flex
              wrap
              gap={6}
              style={{ marginTop: 6 }}
            >
              {task.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </Flex>
          </div>
        )}

        <Typography.Text>
          <strong>{t.status}:</strong>{" "}
          {task.status === "active"
            ? t.active
            : task.status === "completed"
            ? t.completed
            : t.deleted}
        </Typography.Text>

        {task.createdAt && (
          <Typography.Text>
            <strong>{t.createdAt}:</strong>{" "}
            {new Date(task.createdAt).toLocaleString()}
          </Typography.Text>
        )}

        {task.updatedAt && (
          <Typography.Text>
            <strong>{t.updatedAt}:</strong>{" "}
            {new Date(task.updatedAt).toLocaleString()}
          </Typography.Text>
        )}

        {task.completedAt && (
          <Typography.Text>
            <strong>{t.completedAt}:</strong>{" "}
            {new Date(task.completedAt).toLocaleString()}
          </Typography.Text>
        )}

        {task.deletedAt && (
          <Typography.Text>
            <strong>{t.deletedAt}:</strong>{" "}
            {new Date(task.deletedAt).toLocaleString()}
          </Typography.Text>
        )}

        <div>
          <Typography.Text strong>
            {t.backgroundColor}:
          </Typography.Text>

          <div
            style={{
              marginTop: 6,
              width: 24,
              height: 24,
              borderRadius: 4,
              backgroundColor: task.backgroundColor || "#ffffff",
              border: "1px solid #d9d9d9",
            }}
          />
        </div>

        <Flex justify="end">
          <Button onClick={onClose}>
            {t.close}
          </Button>
        </Flex>
      </Flex>
    </Modal>
  );
};

export default TaskView;