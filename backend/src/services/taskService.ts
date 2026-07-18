import fs from 'fs-extra';
import path from 'path';
import { AppSchema } from '../types/Task';

const filePath = path.join(__dirname, '../../tasks.json');

const defaultData: AppSchema = {
  tasks: [],
  settings: {
    cardBgColor: '#ffffff',
    padding: 16,
    titleFontSize: 16,
    descFontSize: 14,
  },
};

async function ensureFileExists(): Promise<void> {
  if (!(await fs.pathExists(filePath))) {
    await fs.outputJson(filePath, defaultData, { spaces: 2 });
  }
}

export const taskService = {
  async getData(): Promise<AppSchema> {
    await ensureFileExists();
    return fs.readJson(filePath);
  },

  async saveData(data: AppSchema): Promise<void> {
    await ensureFileExists();
    await fs.writeJson(filePath, data, { spaces: 2 });
  },
};