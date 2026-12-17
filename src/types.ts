import type { Edge, Node } from "@xyflow/react";
export type ServiceKind = "client" | "loadBalancer" | "server" | "database" | "cache" | "queue";
export type ServiceData = { label:string; kind:ServiceKind; capacity:number; latency:number; status:"healthy"|"down"; description:string };
export type ServiceNode = Node<ServiceData,"service">;
export type TopologyEdge = Edge;
export type Project = { name:string; nodes:ServiceNode[]; edges:TopologyEdge[]; updatedAt:string };
export const SERVICE_CATALOG: Record<ServiceKind, Omit<ServiceData,"label"|"status"> & {label:string;icon:string}> = {
 client:{kind:"client",label:"Client",capacity:5000,latency:2,description:"Generates incoming requests.",icon:"globe"},
 loadBalancer:{kind:"loadBalancer",label:"Load Balancer",capacity:3000,latency:3,description:"Distributes requests across healthy targets.",icon:"network"},
 server:{kind:"server",label:"App Server",capacity:500,latency:18,description:"Processes application requests.",icon:"server"},
 database:{kind:"database",label:"Database",capacity:250,latency:12,description:"Persists application data.",icon:"database"},
 cache:{kind:"cache",label:"Cache",capacity:1800,latency:2,description:"Serves frequently requested data.",icon:"zap"},
 queue:{kind:"queue",label:"Message Queue",capacity:1200,latency:5,description:"Buffers asynchronous work.",icon:"layers"}
};
