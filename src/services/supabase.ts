import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase credentials in .env.local');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ===== API 函数 =====

// 获取所有大类别
export async function fetchCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

// 获取单个类别的所有小事项
export async function fetchTasksByCategory(categoryId: string) {
  const { data, error } = await supabase
    .from('task_items')
    .select('*')
    .eq('category_id', categoryId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

// 获取所有类别关系
export async function fetchCategoryRelations() {
  const { data, error } = await supabase
    .from('category_relations')
    .select('*');
  
  if (error) throw error;
  return data;
}

// 创建新大类别
export async function createCategory(name: string, description?: string, tags: string[] = []) {
  const { data, error } = await supabase
    .from('categories')
    .insert([{ name, description, tags, color: '#3B82F6' }])
    .select();
  
  if (error) throw error;
  return data[0];
}

// 创建新小事项
export async function createTaskItem(
  title: string,
  content: string,
  categoryId: string,
  tags: string[] = []
) {
  const { data, error } = await supabase
    .from('task_items')
    .insert([{ title, content, category_id: categoryId, tags }])
    .select();
  
  if (error) throw error;
  return data[0];
}

// 创建类别关系
export async function createCategoryRelation(
  sourceId: string,
  targetId: string,
  relationName: string,
  relationType?: string
) {
  const { data, error } = await supabase
    .from('category_relations')
    .insert([{ source_id: sourceId, target_id: targetId, relation_name: relationName, relation_type: relationType }])
    .select();
  
  if (error) throw error;
  return data[0];
}

// 删除大类别
export async function deleteCategory(id: string) {
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
}

// 删除小事项
export async function deleteTaskItem(id: string) {
  const { error } = await supabase
    .from('task_items')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
}

// 更新小事项内容
export async function updateTaskItem(id: string, updates: Partial<{ title: string; content: string; completed_at: string | null; tags: string[] }>) {
  const { data, error } = await supabase
    .from('task_items')
    .update(updates)
    .eq('id', id)
    .select();
  
  if (error) throw error;
  return data[0];
}