import SpaceCanvas from '@/components/SpaceCanvas';
import WarpOverlay from '@/components/WarpOverlay';
import Nav from '@/components/Nav';
import Portfolio from '@/components/Portfolio';

export default function Home() {
  return (
    <>
      <SpaceCanvas />
      <WarpOverlay />
      <Nav />
      <Portfolio />
    </>
  );
}
