// 小事项类型定义
export interface TaskItem {
    id: string;
    title: string;
    content: string;
    category_id: string;
    created_at: string;
    completed_at?: string;
    tags: string[];
  }
  
  // 大类别类型定义
  export interface Category {
    id: string;
    name: string;
    description?: string;
    tags: string[];
    color: string;
    created_at: string;
  }
  
  // 类别关系（思维导图的边）
  export interface CategoryRelation {
    id: string;
    source_id: string;
    target_id: string;
    relation_name: string;
    relation_type?: string;
    created_at: string;
  }
  
  // Cytoscape 节点数据格式
  export interface CytoscapeNode {
    data: {
      id: string;
      label: string;
      color?: string;
    };
    position?: { x: number; y: number };
  }
  
  // Cytoscape 边数据格式
  export interface CytoscapeEdge {
    data: {
      id: string;
      source: string;
      target: string;
      label: string;
    };
  }