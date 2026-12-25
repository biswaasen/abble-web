import Scene from '@/components/ui/scene';

export default function Head({ children }) {
  return (
    <header className="head air">
      <div className="head-in">{children}</div>
      <Scene name="field" eager />
    </header>
  );
}
