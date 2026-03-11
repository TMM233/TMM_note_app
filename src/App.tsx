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
    <Layout style={{ height: '100vh' }}>
      <Header style={{ background: '#001529', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0, color: '#fff' }}>📓 Cloud Notes</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
          新建类别
        </Button>
      </Header>

      <Content style={{ padding: '24px', background: '#fff' }}>
        <Spin spinning={isLoading}>
          <MindMap
            onNodeClick={(nodeId) => console.log('Clicked node:', nodeId)}
            onNodeDoubleClick={(nodeId) => console.log('Double clicked node:', nodeId)}
          />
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