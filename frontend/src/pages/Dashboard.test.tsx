import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Dashboard from './Dashboard';
import "@testing-library/jest-dom/vitest";

window.matchMedia = window.matchMedia || function()
{
  return {
    matches: false,
    addListener: vi.fn(),
    removeListener: vi.fn()
  };
};

const defaultSettings =
{
  backgroundColor: '#ffffff',
  padding: 16,
  titleSize: 18,
  descriptionSize: 14,
  titleColor: '#000000',
  textColor: '#333333',
  tagColor: '#666666',
};

describe('Dashboard Component', () =>
{
  it('should show empty screen when there are no tasks', () =>
  {
    render(
      <Dashboard 
        tasks={[]} 
        setTasks={vi.fn()} 
        cardSettings={defaultSettings} 
        language="ua" 
      />
    );
    
    expect(screen.getByText('Нет активных задач')).toBeDefined();
  });

  it('should render task card if it exists', () =>
  {
    const mockTasks: any = [{
      id: 1,
      title: 'Test task',
      description: 'Task description',
      tags: [],
      status: 'active',
    }];

    render(
      <Dashboard 
        tasks={mockTasks} 
        setTasks={vi.fn()} 
        cardSettings={defaultSettings} 
        language="ua" 
      />
    );
    
    expect(screen.getByText('Test task')).toBeDefined();
  });
});