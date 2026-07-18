import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { message } from "antd";
import { fetchTasks } from "../api";
import type { Task } from "../types/Task";
import { mergeTasks } from "../utils/utils";

export const TaskList = () => {
  const getCachedTasks = (): Task[] => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  };

  const { isFetching, error } = useQuery<Task[]>({
    queryKey: ["tasks"],

    queryFn: async () => {
      const lastSync = localStorage.getItem("lastSync");

      const updatedTasks = await fetchTasks(lastSync);

      const currentTasks = getCachedTasks();

      const merged = mergeTasks(currentTasks, updatedTasks);

      localStorage.setItem("tasks", JSON.stringify(merged));
      localStorage.setItem("lastSync", new Date().toISOString());

      return merged;
    },

    initialData: getCachedTasks,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (isFetching) {
      message.loading({
        key: "sync",
        content: "Синхронізація...",
        duration: 0,
      });
    } else {
      message.destroy("sync");
    }

    return () => {
      message.destroy("sync");
    };
  }, [isFetching]);

  if (error) {
    return (
      <div style={{ color: "red" }}>
        Помилка синхронізації даних.
      </div>
    );
  }

  return null;
};