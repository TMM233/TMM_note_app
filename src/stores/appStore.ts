import { create } from 'zustand';
import type { Category, TaskItem, CategoryRelation } from '../types/models';

interface AppState {
  // 数据
  categories: Category[];
  taskItems: TaskItem[];
  relations: CategoryRelation[];
  
  // UI 状态
  selectedCategoryId: string | null;
  selectedTaskId: string | null;
  isLoading: boolean;
  error: string | null;
  
  // 操作
  setCategories: (categories: Category[]) => void;
  setTaskItems: (items: TaskItem[]) => void;
  setRelations: (relations: CategoryRelation[]) => void;
  
  setSelectedCategoryId: (id: string | null) => void;
  setSelectedTaskId: (id: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // 辅助方法
  addCategory: (category: Category) => void;
  removeCategory: (id: string) => void;
  
  addTaskItem: (item: TaskItem) => void;
  removeTaskItem: (id: string) => void;
  updateTaskItem: (id: string, updates: Partial<TaskItem>) => void;
  
  addRelation: (relation: CategoryRelation) => void;
  removeRelation: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  categories: [],
  taskItems: [],
  relations: [],
  
  selectedCategoryId: null,
  selectedTaskId: null,
  isLoading: false,
  error: null,
  
  setCategories: (categories) => set({ categories }),
  setTaskItems: (items) => set({ taskItems: items }),
  setRelations: (relations) => set({ relations }),
  
  setSelectedCategoryId: (id) => set({ selectedCategoryId: id }),
  setSelectedTaskId: (id) => set({ selectedTaskId: id }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  
  addCategory: (category) =>
    set((state) => ({
      categories: [category, ...state.categories],
    })),
  
  removeCategory: (id) =>
    set((state) => ({
      categories: state.categories.filter((c) => c.id !== id),
    })),
  
  addTaskItem: (item) =>
    set((state) => ({
      taskItems: [item, ...state.taskItems],
    })),
  
  removeTaskItem: (id) =>
    set((state) => ({
      taskItems: state.taskItems.filter((t) => t.id !== id),
    })),
  
  updateTaskItem: (id, updates) =>
    set((state) => ({
      taskItems: state.taskItems.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      ),
    })),
  
  addRelation: (relation) =>
    set((state) => ({
      relations: [relation, ...state.relations],
    })),
  
  removeRelation: (id) =>
    set((state) => ({
      relations: state.relations.filter((r) => r.id !== id),
    })),
}));