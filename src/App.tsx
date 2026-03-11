import { useEffect, useState } from 'react';
import { Layout, Button, Modal, Input, Spin } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { MindMap } from './components/MindMap/MindMap';
import { useAppStore } from './stores/appStore';
import {
  fetchCategories,
  fetchCategoryRelations,
  createCategory,
} from './services/supabase';
import './App.css';

const { Header, Content } = Layout;

function App() {
  const { categories, setCategories, setRelations, addCategory, setIsLoading, isLoading } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoryName, setCategoryName] = useState('');

  // 初始化：加载所有数据
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [cats, rels] = await Promise.all([
        fetchCategories(),
        fetchCategoryRelations(),
      ]);
      setCategories(cats);
      setRelations(rels);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateCategory = async () => {
    if (!categoryName.trim()) return;

    try {
      const newCategory = await createCategory(categoryName);
      addCategory(newCategory);
      setCategoryName('');
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to create category:', error);
    }
  };

  return (
    <Layout style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header 
        style={{ 
          background: '#001529', 
          color: '#fff', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          padding: '0 24px',
          flexShrink: 0,
        }}
      >
        <h1 style={{ margin: 0, color: '#fff', fontSize: '20px' }}>📓 Cloud Notes</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
          新建类别
        </Button>
      </Header>

      <Content 
        style={{ 
          flex: 1, 
          padding: '24px', 
          background: '#fff',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Spin spinning={isLoading} style={{ flex: 1, display: 'flex' }}>
          <div style={{ flex: 1, width: '100%' }}>
            <MindMap
              onNodeClick={(nodeId) => console.log('Clicked node:', nodeId)}
              onNodeDoubleClick={(nodeId) => console.log('Double clicked node:', nodeId)}
            />
          </div>
        </Spin>
      </Content>

      <Modal
        title="新建类别"
        open={isModalOpen}
        onOk={handleCreateCategory}
        onCancel={() => setIsModalOpen(false)}
      >
        <Input
          placeholder="输入类别名称"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          onPressEnter={handleCreateCategory}
        />
      </Modal>
    </Layout>
  );
}

export default App;