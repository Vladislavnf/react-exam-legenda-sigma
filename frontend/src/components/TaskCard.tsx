import React from "react";
import { Card, Typography, Button, Flex } from "antd";
import type { Task } from "../types/Task";
import {
  EditOutlined,
  EyeOutlined,
  DeleteOutlined,
  CheckOutlined,
  RollbackOutlined,
} from "@ant-design/icons";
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
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  onComplete?: (task: Task) => void;
  onReturn?: (task: Task) => void;
  onView?: (task: Task) => void;
  cardSettings: CardSettings;
  mode: "dashboard" | "archive";
  language: keyof typeof text;
}

const TaskCard: React.FC<Props> = ({
  task,
  onEdit,
  onDelete,
  onComplete,
  onReturn,
  onView,
  cardSettings,
  mode,
  language,
}) => {
  const t = text[language];

  return (
 <Card
  style={{
    backgroundColor: task.backgroundColor || cardSettings.backgroundColor,

    opacity:
      task.backgroundOpacity ??
      cardSettings.backgroundOpacity ??
      1,

    backgroundImage: task.backgroundImage
      ? `url(${task.backgroundImage})`
      : undefined,

    backgroundSize: task.backgroundSize || "cover",
    backgroundPosition: task.backgroundPosition || "center",
    backgroundRepeat: "no-repeat",

    marginBottom: 12,
    boxShadow: "0 4px 8px rgba(0,0,0,.2)",
    borderRadius: 8,
  }}
  styles={{
    body: {
      padding: cardSettings.padding,
    },
  }}
>
      <Typography.Title
        level={3}
        style={{
          fontSize: cardSettings.titleSize,
          margin: "0 0 8px",
          color: task.titleColor || "#000",
          fontFamily: task.fontFamily || cardSettings.fontFamily,
        }}
      >
        {task.title}
      </Typography.Title>

      <Typography.Paragraph
        style={{
          fontSize: cardSettings.descriptionSize,
          marginBottom: 8,
          color: task.textColor || "#000",
          whiteSpace: "pre-wrap",
          fontFamily: task.fontFamily || cardSettings.fontFamily,
        }}
      >
        {task.description}
      </Typography.Paragraph>

      {task.tags.length > 0 && (
        <Typography.Text
          style={{
            display: "block",
            marginBottom: 8,
            color: task.tagColor || "#666",
            fontFamily: task.fontFamily || cardSettings.fontFamily,
          }}
        >
          {t.tagsLabel}: {task.tags.join(", ")}
        </Typography.Text>
      )}

      {task.createdAt && (
        <Typography.Text
          type="secondary"
          style={{
            display: "block",
            fontSize: 12,
            marginBottom: 6,
          }}
        >
          {t.created}: {new Date(task.createdAt).toLocaleString()}
        </Typography.Text>
      )}

      {task.updatedAt && (
        <Typography.Text
          type="secondary"
          style={{
            display: "block",
            fontSize: 12,
            marginBottom: 12,
          }}
        >
          {t.updated}: {new Date(task.updatedAt).toLocaleString()}
        </Typography.Text>
      )}

      <Flex gap={8} wrap>
        {onView && (
          <Button
            icon={<EyeOutlined />}
            type="primary"
            onClick={() => onView(task)}
          >
            {t.view}
          </Button>
        )}

        {mode === "dashboard" && (
          <>
            {onEdit && (
              <Button
                icon={<EditOutlined />}
                color="green"
                variant="solid"
                onClick={() => onEdit(task)}
              >
                {t.edit}
              </Button>
            )}

            {onComplete && (
              <Button
                icon={<CheckOutlined />}
                color="green"
                variant="solid"
                onClick={() => onComplete(task)}
              >
                {t.complete}
              </Button>
            )}
          </>
        )}

        {mode === "archive" && (
          <>
            {onReturn && (
              <Button
                icon={<RollbackOutlined />}
                color="purple"
                variant="solid"
                onClick={() => onReturn(task)}
              >
                {t.return}
              </Button>
            )}

            {onDelete && (
              <Button
                danger
                type="primary"
                icon={<DeleteOutlined />}
                onClick={() => onDelete(task)}
              >
                {t.delete}
              </Button>
            )}
          </>
        )}
      </Flex>
    </Card>
  );
};

export default TaskCard;