
import ResizerApp from '@/components/ImageResizer/ResizerApp';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="h-full w-full">
      <ResizerApp />
      <Toaster />
    </main>
  );
}
