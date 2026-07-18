import React, { useState, useEffect } from "react";
import {
  Modal,
  Input,
  Button,
  Typography,
  ColorPicker,
  Flex,
  message,
  Upload,
  Select,
   Slider,
} from "antd";
import type { Task } from "../types/Task";
import { UploadOutlined } from "@ant-design/icons";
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
  editingTask: Task | null;
  onSave: (task: Task) => void;
  onCancel: () => void;
  cardSettings: CardSettings; // получаем шаблон из App
  language: keyof typeof text;
}

const TaskEditor: React.FC<Props> = ({ editingTask, onSave, onCancel, cardSettings, language,}) => {
  const t = text[language];
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tags, setTags] = useState("");
  const [bgColor, setBgColor] = useState(cardSettings.backgroundColor);
  const [titleSize, setTitleSize] = useState(cardSettings.titleSize);
  const [descSize, setDescSize] = useState(cardSettings.descriptionSize);
  const [titleColor, setTitleColor] = useState(cardSettings.titleColor);
  const [textColor, setTextColor] = useState(cardSettings.textColor);
  const [tagColor, setTagColor] = useState(cardSettings.tagColor);
  const [fontFamily, setFontFamily] = useState(cardSettings.fontFamily);
  const [backgroundImage, setBackgroundImage] = useState(cardSettings.backgroundImage || "");
  const [backgroundOpacity, setBackgroundOpacity] = useState(cardSettings.backgroundOpacity ?? 1);
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDesc(editingTask.description);
      setTags(editingTask.tags.join(", "));
      setBgColor(editingTask.backgroundColor || cardSettings.backgroundColor);
      setTitleSize(editingTask.titleSize || cardSettings.titleSize);
      setDescSize(editingTask.descriptionSize || cardSettings.descriptionSize);
      setTitleColor(editingTask.titleColor || cardSettings.titleColor);
      setTextColor(editingTask.textColor || cardSettings.textColor);
      setTagColor(editingTask.tagColor || cardSettings.tagColor);
      setFontFamily(editingTask.fontFamily || cardSettings.fontFamily);
      setBackgroundImage(editingTask.backgroundImage || cardSettings.backgroundImage || "");
      setBackgroundOpacity(editingTask.backgroundOpacity ??cardSettings.backgroundOpacity ??1);
    } else {
      // новые заметки берут значения из шаблона
      setTitle("");
      setDesc("");
      setTags("");
      setBgColor(cardSettings.backgroundColor);
      setTitleSize(cardSettings.titleSize);
      setDescSize(cardSettings.descriptionSize);
      setTitleColor(cardSettings.titleColor);
      setTextColor(cardSettings.textColor);
      setTagColor(cardSettings.tagColor);
      setFontFamily(cardSettings.fontFamily);
      setBackgroundImage(cardSettings.backgroundImage || "");
      setBackgroundOpacity(cardSettings.backgroundOpacity ?? 1);
    }
  }, [editingTask, cardSettings]);

  const save = () => {
    if (!title.trim() && !desc.trim() && !tags.trim())
    {
      message.error(t.emptyTask);
      return;
    }
    const now = new Date().toISOString();
    const newTask: Task = {
      id: editingTask ? editingTask.id : Date.now(),
      title,
      description: desc,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      status: editingTask ? editingTask.status : "active",
      createdAt: editingTask ? editingTask.createdAt : now,
      updatedAt: now,
      backgroundColor: bgColor,
      backgroundImage,
      backgroundOpacity,
      backgroundSize: "cover",
      backgroundPosition: "center",
      titleSize,
      descriptionSize: descSize,
      completedAt: editingTask?.completedAt ?? null,
      deletedAt: editingTask?.deletedAt ?? null,
      titleColor,
      textColor,
      tagColor,
      fontFamily,
    };
    onSave(newTask);
  };

  return (
  <Modal
    open
    onCancel={onCancel}
    footer={null}
    width={380}
    centered
    destroyOnHidden
    title={
      <Typography.Title
        level={4}
        style={{ margin: 0, color: "#2e7d32" }}
      >
        {editingTask ? t.editTask : t.createTask}
      </Typography.Title>
    }
  >
    <Flex vertical gap={12}>
      <div>
        <Typography.Text>{t.titleField}</Typography.Text>

        <Input
          list="title-options"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            marginTop: 4,
            fontSize: titleSize,
          }}
        />

        <datalist id="title-options">
          <option value="Планы" />
          <option value="Задачи" />
          <option value="Цели" />
          <option value="Напоминание" />
          <option value="Проекты" />
          <option value="Режим дня" />
          <option value="Чек-лист" />
          <option value="Рацион" />
        </datalist>
      </div>

      <div>
        <Typography.Text>{t.descriptionField}</Typography.Text>

        <Input.TextArea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          autoSize={{ minRows: 3 }}
          style={{
            marginTop: 4,
            resize: "none",
            fontSize: descSize,
          }}
        />
      </div>

      <div>
        <Typography.Text>{t.tagsField}</Typography.Text>

        <Input
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          style={{ marginTop: 4 }}
        />
      </div>

      <div>
        <Typography.Text>{t.backgroundColor}</Typography.Text>

        <div style={{ marginTop: 6 }}>
          <ColorPicker
            value={bgColor}
            onChange={(c) => setBgColor(c.toHexString())}
          />
        </div>
      </div>

      <div>
        <Typography.Text>{t.backgroundImage}</Typography.Text>

        <div style={{ marginTop: 6 }}>
          <Upload
            showUploadList={false}
            beforeUpload={(file) => {
              const reader = new FileReader();

              reader.onload = () => {
                setBackgroundImage(reader.result as string);
              };

              reader.readAsDataURL(file);

              return false;
            }}
          >
            <Button icon={<UploadOutlined />}>
              {t.chooseImage}
            </Button>
          </Upload>
        </div>
      </div>
<div>
  <Typography.Text>{t.backgroundOpacity}</Typography.Text>

  <div style={{ marginTop: 6 }}>
    <Slider
      min={0}
      max={1}
      step={0.05}
      value={backgroundOpacity}
      onChange={setBackgroundOpacity}
    />
  </div>
</div>
      <div>
        <Typography.Text>{t.titleColor}</Typography.Text>

        <div style={{ marginTop: 6 }}>
          <ColorPicker
            value={titleColor}
            onChange={(c) => setTitleColor(c.toHexString())}
          />
        </div>
      </div>

      <div>
        <Typography.Text>{t.textColor}</Typography.Text>

        <div style={{ marginTop: 6 }}>
          <ColorPicker
            value={textColor}
            onChange={(c) => setTextColor(c.toHexString())}
          />
        </div>
      </div>

      <div>
        <Typography.Text>{t.tagColor}</Typography.Text>

        <div style={{ marginTop: 6 }}>
          <ColorPicker
            value={tagColor}
            onChange={(c) => setTagColor(c.toHexString())}
          />
        </div>
      </div>

      <div>
        <Typography.Text>{t.font}</Typography.Text>

        <Select
          style={{
            width: "100%",
            marginTop: 6,
          }}
          value={fontFamily}
          onChange={setFontFamily}
          options={[
            { value: "Arial", label: "Arial" },
            { value: "Verdana", label: "Verdana" },
            { value: "Tahoma", label: "Tahoma" },
            { value: "Georgia", label: "Georgia" },
            { value: "Times New Roman", label: "Times New Roman" },
            { value: "Trebuchet MS", label: "Trebuchet MS" },
            { value: "Courier New", label: "Courier New" },
            { value: "Comic Sans MS", label: "Comic Sans MS" },
          ]}
        />
      </div>

      <Flex justify="end" gap={10}>
        <Button
          type="primary"
          onClick={save}
        >
          {t.save}
        </Button>

        <Button onClick={onCancel}>
          {t.cancel}
        </Button>
      </Flex>
    </Flex>
  </Modal>
);
};

export default TaskEditor;