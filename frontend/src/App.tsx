import React, { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import Archive from "./pages/Archive";
import Settings from "./Settings";
import type { Task } from "./types/Task";
import { Spin } from "antd";
import {Layout,Typography,Button,Input,Checkbox,Space,Modal,Divider,Flex,FloatButton,Select} from "antd";
import {HomeOutlined,SettingOutlined,InboxOutlined,TeamOutlined,} from "@ant-design/icons";
import {ConfigProvider,theme,Switch} from "antd";
import { TaskList } from "./components/TaskList";
import { text } from "./utils/language";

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

const App: React.FC = () => {
  const [page, setPage] = useState<"dashboard" | "archive" | "settings">("dashboard");
  const [tasks, setTasks] = useState<Task[]>(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});
  const [search, setSearch] = useState("");
  const [fields, setFields] = useState<string[]>(["title", "description", "tags"]);

  const [showAuthors, setShowAuthors] = useState(false);
  const [barrelOpen, setBarrelOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  
  // Загружаем настройки карточек из localStorage
  const saved = localStorage.getItem("cardSettings");
  const initialSettings: CardSettings = saved
    ? JSON.parse(saved)
    : {
        backgroundColor: "#ffffff",
        padding: 10,
        titleSize: 16,
        descriptionSize: 14,
      };
      useEffect(() => {
  setTimeout(() => {
    setLoading(false);
  }, 1200);
}, []);
  const [cardSettings, setCardSettings] = useState<CardSettings>(initialSettings);
      useEffect(() => {
      localStorage.setItem("tasks", JSON.stringify(tasks));
        }, [tasks]);
const [dark,setDark]=useState(false);
const [language, setLanguage] = useState<keyof typeof text>("ru");
  // фильтрация задач
  const filtered = tasks.filter((t: Task) => {
    const text = search.toLowerCase();
    const allSelected = fields.length === 3;
        if (loading) {
      return (
        <div
          style={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <Spin size="large" tip="Загрузка Task Manager..." />
        </div>
      );
    }
    if (allSelected) {
      return (
        t.title.toLowerCase().includes(text) ||
        t.description.toLowerCase().includes(text) ||
        t.tags.some(tag => tag.toLowerCase().includes(text))
      );
    }
    return fields.some(f => {
      if (f === "title") return t.title.toLowerCase().includes(text);
      if (f === "description") return t.description.toLowerCase().includes(text);
      if (f === "tags") return t.tags.some(tag => tag.toLowerCase().includes(text));
      return false;
    });
  });

  const returnTask = (task: Task) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, status: "active", updatedAt: new Date().toISOString() } : t
      )
    );
  };

  // стиль для кнопок в шапке
  return (
  <ConfigProvider
    theme={{
      algorithm: dark
        ? theme.darkAlgorithm
        : theme.defaultAlgorithm,
    }}
  >
    <Layout
      style={{
        minHeight: "100vh",
      }}
    >
    <Layout.Header
  style={{
    background: "#4CAF50",
    padding: "10px 16px",
    height: "auto",
    lineHeight: "normal",
  }}
>
  <Flex
    justify="space-between"
    align="center"
    wrap
    gap={16}
  >
    <Space wrap size="middle">
      <Typography.Title
        level={4}
        style={{
          margin: 0,
          color: "white",
        }}
      >
        {text[language].title}
      </Typography.Title>
      <Switch
          checked={dark}
          checkedChildren="🌙"
          unCheckedChildren="☀️"
          onChange={setDark}
      />
      <Select
  value={language}
  onChange={setLanguage}
  style={{ width: 170 }}
  options={[
    { value: "ua", label: "🇺🇦 Українська" },
    { value: "ru", label: "🇷🇺 Русский" },
    { value: "en", label: "🇬🇧 English" },
    { value: "de", label: "🇩🇪 Deutsch" },
    { value: "fr", label: "🇫🇷 Français" },
    { value: "es", label: "🇪🇸 Español" },
    { value: "pl", label: "🇵🇱 Polski" },
    { value: "it", label: "🇮🇹 Italiano" },
  ]}
/>
     <Button
    icon={<HomeOutlined />}
    onClick={() => setPage("dashboard")}
>
    {text[language].dashboard}
</Button>

      <Button
    icon={<InboxOutlined />}
    onClick={() => setPage("archive")}
>
    {text[language].archive}
</Button>

      <Button
    icon={<SettingOutlined />}
    onClick={() => setPage("settings")}
>
    {text[language].settings}
</Button>

      <Button
    icon={<TeamOutlined />}
    onClick={() => setShowAuthors(true)}
>
       {text[language].authors}
      </Button>
    </Space>

    <Flex
      align="center"
      wrap
      gap={8}
    >
      <Input
        placeholder={text[language].search}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: 180 }}
      />

      <Checkbox
        checked={fields.includes("title")}
        onChange={(e) =>
          setFields((prev) =>
            e.target.checked
              ? [...prev, "title"]
              : prev.filter((f) => f !== "title")
          )
        }
      >
        {text[language].titleSearch}
      </Checkbox>

      <Checkbox
        checked={fields.includes("description")}
        onChange={(e) =>
          setFields((prev) =>
            e.target.checked
              ? [...prev, "description"]
              : prev.filter((f) => f !== "description")
          )
        }
      >
        {text[language].descriptionSearch}
      </Checkbox>

      <Checkbox
        checked={fields.includes("tags")}
        onChange={(e) =>
          setFields((prev) =>
            e.target.checked
              ? [...prev, "tags"]
              : prev.filter((f) => f !== "tags")
          )
        }
      >
        {text[language].tagsSearch}
      </Checkbox>
    </Flex>
  </Flex>
</Layout.Header>
    <Layout.Content
      style={{
        padding: 16,
      }}
    >
    <TaskList />
      {loading ? (
        <Flex
          justify="center"
          align="center"
          style={{
            height: "70vh",
          }}
        >
          <Spin
            size="large"
            tip="Загрузка Task Manager..."
          />
        </Flex>
      ) : (
        <>
          {page === "dashboard" && (
            <Dashboard
              tasks={filtered}
              setTasks={setTasks}
              cardSettings={cardSettings}
              language={language}
            />
          )}

          {page === "archive" && (
            <Archive
              tasks={filtered}
              setTasks={setTasks}
              returnTask={returnTask}
              cardSettings={cardSettings}
                language={language}

            />
          )}

          {page === "settings" && (
            <Settings
              language={language}

              onUpdate={setCardSettings}
            />
          )}
        </>
      )}
    </Layout.Content>

    <Modal
      open={showAuthors}
      centered
      onCancel={() => setShowAuthors(false)}
      footer={[
        <Button
          key="close"
          type="primary"
          onClick={() => setShowAuthors(false)}
        >
          Закрыть
        </Button>,
      ]}
      title="Про гениев создатилей"
    >
      <Divider />

      <Typography.Text strong>
        Название:
      </Typography.Text>

      <Typography.Paragraph>
        Task Manager
      </Typography.Paragraph>

      <Typography.Title level={5}>
        Создатели
      </Typography.Title>

      <ul>
        <li>Моисеева Эльвира</li>
        <li>Ридош Владислав</li>
        <li>Тимур Кулибаба </li>
        <li>Клёван Даниил</li>
      </ul>

      <Typography.Title level={5}>
        Технологии
      </Typography.Title>

      <ul>
        <li>React</li>
        <li>TypeScript</li>
        <li>Vite</li>
      </ul>

      <Typography.Paragraph>
        Приложение предназначено для создания,
        редактирования, просмотра, архивирования
        и удаление задач XD
      </Typography.Paragraph>
    </Modal>
    <FloatButton
  style={{
    left: 24,
    bottom: 24,
    width: 70,
    height: 70,
  }}
  icon={
    <span
      style={{
        fontSize: 36,
      }}
    >
      🛢️
    </span>
  }
  onClick={() => setBarrelOpen(true)}
/>

<Modal
  open={barrelOpen}
  centered
  title="🛢️Бочок Потік"
  footer={[
    <Button
      key="ok"
      type="primary"
      onClick={() => setBarrelOpen(false)}
    >
      Закрыть
    </Button>,
  ]}
  onCancel={() => setBarrelOpen(false)}
>
  <Typography.Title
    level={3}
    style={{
      textAlign: "center",
    }}
  >
    У нас потік бочок 🛢️
  </Typography.Title>
</Modal>
  </Layout>
</ConfigProvider>
);
};

export default App;
