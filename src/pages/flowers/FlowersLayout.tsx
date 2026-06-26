import { Outlet } from 'react-router-dom';
import FlowersHeader from '@/components/flowers/FlowersHeader';
import FlowersFooter from '@/components/flowers/FlowersFooter';

export default function FlowersLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-floral-warm-white font-sans">
      <FlowersHeader />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <FlowersFooter />
    </div>
  );
}
