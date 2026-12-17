import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Edge, Node } from "@xyflow/react";
import type { ServiceData, ServiceKind } from "./types";
import { SERVICE_CATALOG } from "./types";
type State = { nodes:Node<ServiceData>[]; edges:Edge[]; selectedNodeId:string|null; running:boolean; rps:number; requests:number; errors:number; latency:number; addNode:(kind:ServiceKind)=>void; setNodes:(nodes:Node<ServiceData>[])=>void; setEdges:(edges:Edge[])=>void; selectNode:(id:string|null)=>void; updateNode:(id:string,patch:Partial<ServiceData>)=>void; removeNode:(id:string)=>void; toggleNode:(id:string)=>void; setRunning:(running:boolean)=>void; setRps:(rps:number)=>void; tick:()=>void; resetMetrics:()=>void; loadDemo:()=>void; clear:()=>void };
const demoNodes:Node<ServiceData>[]=[
{id:"client-1",type:"service",position:{x:80,y:210},data:{...SERVICE_CATALOG.client,status:"healthy"}},
{id:"lb-1",type:"service",position:{x:340,y:210},data:{...SERVICE_CATALOG.loadBalancer,status:"healthy"}},
{id:"api-1",type:"service",position:{x:620,y:90},data:{...SERVICE_CATALOG.server,label:"API Server 01",status:"healthy"}},
{id:"api-2",type:"service",position:{x:620,y:330},data:{...SERVICE_CATALOG.server,label:"API Server 02",status:"healthy"}},
{id:"db-1",type:"service",position:{x:920,y:90},data:{...SERVICE_CATALOG.database,status:"healthy"}},
{id:"cache-1",type:"service",position:{x:920,y:330},data:{...SERVICE_CATALOG.cache,status:"healthy"}}];
const demoEdges:Edge[]=[{id:"e1",source:"client-1",target:"lb-1",animated:true},{id:"e2",source:"lb-1",target:"api-1",animated:true},{id:"e3",source:"lb-1",target:"api-2",animated:true},{id:"e4",source:"api-1",target:"db-1",animated:true},{id:"e5",source:"api-2",target:"cache-1",animated:true}];
export const useFaultline=create<State>()(persist((set,get)=>({
nodes:demoNodes,edges:demoEdges,selectedNodeId:null,running:false,rps:120,requests:0,errors:0,latency:0,
addNode:kind=>{const t=SERVICE_CATALOG[kind],count=get().nodes.filter(n=>n.data.kind===kind).length+1,id=kind+"-"+Date.now();set(s=>({nodes:[...s.nodes,{id,type:"service",position:{x:180+(s.nodes.length%3)*230,y:100+Math.floor(s.nodes.length/3)*150},data:{...t,label:count>1?t.label+" "+count:t.label,status:"healthy"}}]}));},
setNodes:nodes=>set({nodes}),setEdges:edges=>set({edges}),selectNode:selectedNodeId=>set({selectedNodeId}),
updateNode:(id,patch)=>set(s=>({nodes:s.nodes.map(n=>n.id===id?{...n,data:{...n.data,...patch}}:n)})),
removeNode:id=>set(s=>({nodes:s.nodes.filter(n=>n.id!==id),edges:s.edges.filter(e=>e.source!==id&&e.target!==id),selectedNodeId:null})),
toggleNode:id=>set(s=>({nodes:s.nodes.map(n=>n.id===id?{...n,data:{...n.data,status:n.data.status==="healthy"?"down":"healthy"}}:n)})),
setRunning:running=>set({running}),setRps:rps=>set({rps}),
tick:()=>set(s=>{const active=s.nodes.filter(n=>n.data.kind==="server"&&n.data.status==="healthy"),db=s.nodes.find(n=>n.data.kind==="database"&&n.data.status==="healthy"),cap=active.reduce((a,n)=>a+n.data.capacity,0),fail=Math.max(0,s.rps-cap),avg=active.length?active.reduce((a,n)=>a+n.data.latency,0)/active.length:0;return {requests:s.requests+s.rps,errors:s.errors+fail,latency:Math.round(avg+(db?db.data.latency:80)+(fail?35:0))};}),
resetMetrics:()=>set({requests:0,errors:0,latency:0}),loadDemo:()=>set({nodes:demoNodes,edges:demoEdges,selectedNodeId:null}),clear:()=>set({nodes:[],edges:[],selectedNodeId:null,running:false,requests:0,errors:0,latency:0})
}),{name:"faultline-project-v1",partialize:s=>({nodes:s.nodes,edges:s.edges})}));
