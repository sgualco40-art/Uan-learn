import { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type Connection,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { GlassPanel } from '@/components/ui/GlassPanel';

const palette: Node[] = [
  { id: 'u', position: { x: 40, y: 120 }, data: { label: 'U(s)' }, style: { width: 72 } },
  { id: 'sum', position: { x: 160, y: 110 }, data: { label: 'Σ' }, style: { width: 48, height: 48 } },
  { id: 'k', position: { x: 280, y: 120 }, data: { label: 'K' }, style: { width: 56 } },
  { id: 'int', position: { x: 400, y: 120 }, data: { label: '1/s' }, style: { width: 56 } },
  { id: 'y', position: { x: 520, y: 120 }, data: { label: 'Y(s)' }, style: { width: 72 } },
];

const paletteEdges: Edge[] = [
  { id: 'e-u-sum', source: 'u', target: 'sum' },
  { id: 'e-sum-k', source: 'sum', target: 'k' },
  { id: 'e-k-int', source: 'k', target: 'int' },
  { id: 'e-int-y', source: 'int', target: 'y' },
];

function describePath(nodes: Node[], edges: Edge[]): string {
  const ids = new Set(nodes.map((n) => n.id));
  const path: string[] = [];
  let cur = 'u';
  const maxSteps = 12;
  for (let i = 0; i < maxSteps; i++) {
    const node = nodes.find((n) => n.id === cur);
    if (node) path.push(String(node.data.label));
    const edge = edges.find((e) => e.source === cur && ids.has(e.target));
    if (!edge) break;
    cur = edge.target;
    if (cur === 'y') {
      const yNode = nodes.find((n) => n.id === 'y');
      if (yNode) path.push(String(yNode.data.label));
      break;
    }
  }
  if (path.length < 2) return 'Conecta U → Σ → K → 1/s → Y (o arrastra nodos).';
  const hasInt = path.some((p) => p.includes('1/s'));
  const hasGain = path.some((p) => p === 'K');
  if (hasGain && hasInt) return 'Serie aproximada: G(s) ≈ K/s (integrador con ganancia).';
  if (hasGain) return 'Serie con ganancia: G(s) ≈ K.';
  if (hasInt) return 'Integrador: G(s) ≈ 1/s.';
  return `Cadena: ${path.join(' → ')}`;
}

export function BlockDiagramLab() {
  const [nodes, setNodes, onNodesChange] = useNodesState(palette);
  const [edges, setEdges, onEdgesChange] = useEdgesState(paletteEdges);

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  const hint = useMemo(() => describePath(nodes, edges), [nodes, edges]);

  const reset = () => {
    setNodes(palette);
    setEdges(paletteEdges);
  };

  return (
    <div className="space-y-4">
      <GlassPanel>
        <h2 className="text-lg font-semibold">Editor de diagramas de bloques</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Arrastra nodos, conecta salidas a entradas y observa la interpretación en dominio s. Basado
          en el capítulo de diagramas de bloques.
        </p>
        <p className="mt-3 rounded-lg bg-accent-cyan/10 px-3 py-2 font-mono text-sm text-accent-cyan">
          {hint}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-3 text-xs text-zinc-400 underline hover:text-white"
        >
          Restaurar ejemplo
        </button>
      </GlassPanel>

      <div className="h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          colorMode="dark"
        >
          <Background gap={16} color="#333" />
          <Controls />
          <MiniMap pannable zoomable />
        </ReactFlow>
      </div>
    </div>
  );
}
