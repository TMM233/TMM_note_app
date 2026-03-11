import React, { useEffect, useRef } from 'react';
import { Network, DataSet } from 'vis-network/standalone';
import type { CytoscapeNode, CytoscapeEdge } from '../../types/models';
import { useAppStore } from '../../stores/appStore';
import './MindMap.css';

interface MindMapProps {
  onNodeClick?: (nodeId: string) => void;
  onNodeDoubleClick?: (nodeId: string) => void;
}

export const MindMap: React.FC<MindMapProps> = ({ onNodeClick, onNodeDoubleClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const networkRef = useRef<Network | null>(null);
  const { categories, relations } = useAppStore();

  useEffect(() => {
    if (!containerRef.current || categories.length === 0) {
      return;
    }

    // 转换数据格式
    const nodes = new DataSet(
      categories.map((cat) => ({
        id: cat.id,
        label: cat.name,
        color: cat.color,
        shape: 'dot',
        size: 30,
        font: { size: 14 },
        title: cat.description || cat.name,
      }))
    );

    const edges = new DataSet(
      relations.map((rel) => ({
        id: rel.id,
        from: rel.source_id,
        to: rel.target_id,
        label: rel.relation_name,
        arrows: 'to',
      }))
    );

    const options = {
      physics: {
        enabled: true,
        barnesHut: {
          gravitationalConstant: -26000,
          centralGravity: 0.3,
          springLength: 200,
        },
        stabilization: {
          iterations: 200,
        },
      },
      interaction: {
        hover: true,
        navigationButtons: false, // 禁用导航按钮，用键盘代替
        keyboard: {
          enabled: true,
          speed: { x: 10, y: 10, zoom: 0.02 },
        },
        zoomView: true,
        dragView: true,
      },
      layout: {
        randomSeed: 42, // 稳定布局
      },
    };

    // 清除旧的网络
    if (networkRef.current) {
      networkRef.current.destroy();
    }

    // 创建新网络
    networkRef.current = new Network(
      containerRef.current,
      { nodes, edges },
      options
    );

    // 设置初始视图，防止 canvas 过度扩展
    if (networkRef.current) {
      setTimeout(() => {
        networkRef.current?.fit({
          animation: {
            duration: 1000,
            easingFunction: 'easeInOutQuad',
          },
        });
      }, 500);
    }

    // 绑定事件
    networkRef.current.on('click', (event: any) => {
      if (event.nodes.length > 0) {
        onNodeClick?.(event.nodes[0]);
      }
    });

    networkRef.current.on('doubleClick', (event: any) => {
      if (event.nodes.length > 0) {
        onNodeDoubleClick?.(event.nodes[0]);
      }
    });

    // 防止 canvas 高度异常增长
    const handleResize = () => {
      if (networkRef.current && containerRef.current) {
        networkRef.current.redraw();
      }
    };

    window.addEventListener('resize', handleResize);

    // 清理函数
    return () => {
      window.removeEventListener('resize', handleResize);
      if (networkRef.current) {
        networkRef.current.destroy();
      }
    };
  }, [categories, relations, onNodeClick, onNodeDoubleClick]);

  return (
    <div className="mindmap-wrapper">
      {categories.length > 0 ? (
        <div ref={containerRef} className="mindmap-container" />
      ) : (
        <div className="mindmap-empty">
          <p>还没有任何类别，请先创建一个</p>
        </div>
      )}
    </div>
  );
};