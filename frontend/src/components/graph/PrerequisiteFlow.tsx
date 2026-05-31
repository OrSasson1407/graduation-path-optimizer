"use client";

import React, { useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';

// Initial Mock Data representing a Software Engineering path
const initialNodes = [
  { id: '1', position: { x: 250, y: 50 }, data: { label: 'Intro to CS (CS101)' }, className: 'bg-emerald-500 text-white font-bold border-none rounded-md p-4 w-48 text-center' },
  { id: '2', position: { x: 100, y: 150 }, data: { label: 'Data Structures (CS201)' }, className: 'bg-blue-500 text-white font-bold border-none rounded-md p-4 w-48 text-center' },
  { id: '3', position: { x: 400, y: 150 }, data: { label: 'Discrete Math (MATH201)' }, className: 'bg-blue-500 text-white font-bold border-none rounded-md p-4 w-48 text-center' },
  { id: '4', position: { x: 250, y: 300 }, data: { label: 'Algorithms (CS301)' }, className: 'bg-slate-700 text-slate-300 font-bold border-none rounded-md p-4 w-48 text-center border-2 border-dashed border-slate-500' },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e2-4', source: '2', target: '4', animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
  { id: 'e3-4', source: '3', target: '4', animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
];

export default function PrerequisiteFlow() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div style={{ width: '100%', height: '70vh' }} className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/50">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Controls className="bg-slate-800 border-none fill-white" />
        <MiniMap nodeColor="#3b82f6" maskColor="rgba(15, 23, 42, 0.8)" style={{ backgroundColor: '#1e293b' }} />
        <Background color="#334155" gap={16} />
      </ReactFlow>
    </div>
  );
}
