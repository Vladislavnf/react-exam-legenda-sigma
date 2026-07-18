import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TaskCard from './TaskCard';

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

describe('TaskCard', () =>
{
  it('shows texts', () =>
  {
    const mockTask: any =
    {
      id: 1,
      title: 'Porsche API',
      description: 'Fetch JSON',
      tags: ['api'],
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    render(
      <TaskCard 
        task={mockTask} 
        cardSettings={defaultSettings} 
        mode="dashboard"
        language="ua" 
      />
    );

    expect(screen.getByText('Porsche API')).toBeDefined();
    expect(screen.getByText('Fetch JSON')).toBeDefined();
  });

  it('shows buttons', () =>
  {
    const mockTask: any =
    {
      id: 2,
      title: 'Update 911',
      description: 'Add specs',
      tags: ['cars'],
      status: 'active',
    };

    render(
      <TaskCard 
        task={mockTask} 
        cardSettings={defaultSettings} 
        mode="dashboard" 
        onEdit={vi.fn()} 
        onDelete={vi.fn()} 
        language="ua" 
      />
    );

    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });
});