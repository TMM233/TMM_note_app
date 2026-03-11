import React, { useEffect, useRef, useState } from 'react';
import CytoscapeComponent from 'react-cytoscapejs';
import type { CytoscapeNode, CytoscapeEdge } from '../../types/models';
import { useAppStore } from '../../stores/appStore';
import './MindMap.css';

interface MindMapProps {
  onNodeClick?: (nodeId: string) => void;
  onNodeDoubleClick?: (nodeId: string) => void;
}

export const MindMap: React.FC<MindMapProps> = ({ onNodeClick, onNodeDoubleClick }) => {
  const cyRef = useRef<any>(null);
  const { categories, relations } = useAppStore();
  const [elements, setElements] = useState<Array<CytoscapeNode | CytoscapeEdge>>([]);

  // 将数据转换为 Cytoscape 可以使用的格式
  useEffect(() => {
    const nodes: CytoscapeNode[] = categories.map((cat) => ({
      data: {
        id: cat.id,
        label: cat.name,
        color: cat.color,
      },
    }));

    const edges: CytoscapeEdge[] = relations.map((rel) => ({
      data: {
        id: rel.id,
        source: rel.source_id,
        target: rel.target_id,
        label: rel.relation_name,
      },
    }));

    setElements([...nodes, ...edges]);
  }, [categories, relations]);

  const handleNodeClick = (event: any) => {
    const node = event.target;
    if (node.isNode?.()) {
      onNodeClick?.(node.id());
    }
  };

  const handleNodeDoubleClick = (event: any) => {
    const node = event.target;
    if (node.isNode?.()) {
      onNodeDoubleClick?.(node.id());
    }
  };

  const cytoscapeStyle: any= [
    {
      selector: 'node',
      style: {
        'background-color': 'data(color)',
        label: 'data(label)',
        'text-valign': 'center' as const,
        'text-halign': 'center' as const,
        width: 80,
        height: 80,
        'font-size': 12,
        color: '#fff',
        'border-width': 2,
        'border-color': '#333',
      },
    },
    {
      selector: 'edge',
      style: {
        'target-arrow-shape': 'triangle' as const,
        'line-color': '#999',
        'target-arrow-color': '#999',
        label: 'data(label)',
        'text-background-color': '#fff',
        'text-background-opacity': 1,
        'text-background-padding': 4,
      },
    },
    {
      selector: 'node:selected',
      style: {
        'border-color': '#0066cc',
        'border-width': 3,
      },
    },
  ];

  return (
    <div className="mindmap-container">
      {elements.length > 0 ? (
        <CytoscapeComponent
          elements={elements}
          style={{ width: '100%', height: '100%' }}
          cy={(cy: any) => {
            cyRef.current = cy;
            cy.on('tap', handleNodeClick);
            cy.on('dbltap', handleNodeDoubleClick);
            
            // 自动布局
            const layout = cy.layout({
              name: 'cose',
              directed: true,
              animate: true,
              animationDuration: 500,
            });
            layout.run();
          }}
          stylesheet={cytoscapeStyle}
        />
      ) : (
        <div className="mindmap-empty">
          <p>还没有任何类别，请先创建一个</p>
        </div>
      )}
    </div>
  );
};