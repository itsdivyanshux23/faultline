import { memo } from "react";
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";
import { Database, Globe, Layers, Network, Server, Zap } from "lucide-react";
import type { ServiceData } from "../types";
const icons={client:Globe,loadBalancer:Network,server:Server,database:Database,cache:Zap,queue:Layers};
function ServiceNode({data,selected}:NodeProps<Node<ServiceData,"service">>){const Icon=icons[data.kind];return <div className={`service-node ${selected?"selected":""} ${data.status==="down"?"is-down":""}`}><Handle type="target" position={Position.Left}/><div className="node-top"><span className="node-icon"><Icon size={17}/></span><span className={`status-dot ${data.status}`}/></div><div className="node-label">{data.label}</div><div className="node-meta">{data.kind==="server"?data.capacity+" req/s":data.latency+" ms base"}</div><Handle type="source" position={Position.Right}/></div>}
export default memo(ServiceNode);
