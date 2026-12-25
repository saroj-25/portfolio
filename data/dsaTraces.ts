export type Edge = [number, number, number];
export type Frame = {
  action: string;
  detail: string;
  values: string[];
  active: number[];
  edges?: Edge[];
  chosen?: number[];
  positions?: [number, number][];
};
export type Trace = { id: string; title: string; kind: "array" | "stack" | "queue" | "list" | "tree" | "graph" | "matrix" | "rods"; frames: Frame[] };

const frame = (action: string, detail: string, values: (string | number)[], active: number[] = [], extra: Partial<Frame> = {}): Frame =>
  ({ action, detail, values: values.map(String), active: [...active], ...extra });
function sorting(id: string, title: string): Trace {
  const a = [5, 3, 4, 1], frames: Frame[] = [frame("Start", "Read the four values.", a)];
  const save = (action: string, detail: string, active: number[]) => frames.push(frame(action, detail, a, active));
  if (id === "bubble" || id === "exchange") {
    for (let end = a.length - 1; end > 0; end--) for (let j = 0; j < end; j++) {
      const k = id === "bubble" ? j + 1 : end;
      save("Compare " + a[j] + " and " + a[k], "Check whether the pair is out of order.", [j,k]);
      if (a[j] > a[k]) { [a[j],a[k]] = [a[k],a[j]]; save("Swap", "Move the smaller value left.", [j,k]); }
      if (id === "exchange") break;
    }
    if (id === "exchange") { // General exchange sort compares every later element.
      const b = [5,3,4,1]; frames.splice(1); a.splice(0,4,...b);
      for (let j=0;j<a.length-1;j++) for(let k=j+1;k<a.length;k++) {
        save("Compare positions " + j + " and " + k, "Compare each later value with the current value.", [j,k]);
        if(a[j]>a[k]) { [a[j],a[k]]=[a[k],a[j]]; save("Exchange", "Swap the out-of-order values.", [j,k]); }
      }
    }
  } else if (id === "selection") {
    for (let i=0;i<a.length-1;i++) {
      let min=i;
      for(let j=i+1;j<a.length;j++) {
        save("Compare minimum", "Compare " + a[min] + " with " + a[j] + ".", [min,j]);
        if(a[j]<a[min]) min=j;
      }
      if(min!==i) { [a[i],a[min]]=[a[min],a[i]]; save("Place minimum", "The sorted prefix grows by one.", [i,min]); }
    }
  } else if (id === "insertion") {
    for(let i=1;i<a.length;i++) {
      const key=a[i]; let j=i-1;
      save("Take key " + key, "Insert into the sorted prefix.", [i]);
      while(j>=0 && a[j]>key) { a[j+1]=a[j]; save("Shift right", "The key is held separately.", [j,j+1]); j--; }
      a[j+1]=key; save("Insert " + key, "The prefix is sorted.", [j+1]);
    }
  } else if (id === "merge") {
    function merge(lo: number, hi: number) {
      if(hi-lo<2) return;
      const mid=Math.floor((lo+hi)/2); save("Split " + lo + "…" + (hi-1), "Divide the range into two halves.", [lo,mid]);
      merge(lo,mid); merge(mid,hi);
      const left=a.slice(lo,mid),right=a.slice(mid,hi); let l=0,r=0;
      for(let k=lo;k<hi;k++) {
        a[k]=r>=right.length || (l<left.length && left[l]<=right[r]) ? left[l++] : right[r++];
        save("Merge into position " + k, "Take the next smallest value from the temporary halves.", [k]);
      }
    }
    merge(0,a.length);
  } else if (id === "quick") {
    function quick(lo: number, hi: number) {
      if(lo>=hi) return;
      const pivot=a[hi]; let i=lo;
      save("Choose pivot " + pivot, "Use the final element in this range.", [hi]);
      for(let j=lo;j<hi;j++) {
        save("Compare with pivot", "Check " + a[j] + " against " + pivot + ".", [j,hi]);
        if(a[j]<=pivot) { [a[i],a[j]]=[a[j],a[i]]; save("Partition", "Move a value into the lower partition.", [i,j]); i++; }
      }
      [a[i],a[hi]]=[a[hi],a[i]]; save("Place pivot", "The pivot is now in its final position.", [i]);
      quick(lo,i-1); quick(i+1,hi);
    }
    quick(0,a.length-1);
  }
  frames.push(frame("Sorted", "The array is in ascending order.", a));
  return { id, title, kind: "array", frames };
}
function search(binary: boolean): Trace {
  const a=[1,3,4,5,7,9], target=7, frames: Frame[]=[frame("Start", "Find 7 in the sorted array.", a)];
  let lo=0,hi=a.length-1;
  while(lo<=hi) {
    const mid=binary ? Math.floor((lo+hi)/2) : lo;
    frames.push(frame("Inspect index " + mid, "Compare " + a[mid] + " with " + target + (binary ? ". Search range " + lo + "–" + hi + "." : "."),a,[mid]));
    if(a[mid]===target) { frames.push(frame("Found", "7 is at index " + mid + ".",a,[mid])); break; }
    if(binary && a[mid]>target) hi=mid-1; else lo=mid+1;
  }
  return { id: binary ? "binary" : "linear", title: binary ? "Binary search" : "Linear search", kind: "array", frames };
}
function operations(id: string): Trace {
  if(id==="stack") {
    const a:string[]=[], frames:Frame[]=[frame("Empty stack","Top is −1.",a)];
    for(const n of ["10","20","30"]) { a.push(n); frames.push(frame("Push " + n,"Add at the top.",a,[a.length-1])); }
    const n=a.pop();frames.push(frame("Pop " + n,"Remove the most recently added value.",a,[a.length-1]));
    return {id,title:"Stack push and pop",kind:"stack",frames};
  }
  if(id==="postfix") {
    const a:number[]=[],frames:Frame[]=[frame("Start","Evaluate 8 3 − 2 ×.",a)];
    for(const token of ["8","3","-","2","*"]) {
      if(token==="-" || token==="*") { const b=a.pop()!,x=a.pop()!;a.push(token==="-"?x-b:x*b);frames.push(frame("Apply " + token,x+" "+token+" "+b+" = "+a.at(-1),a,[a.length-1])); }
      else {a.push(+token);frames.push(frame("Push "+token,"Read the next operand.",a,[a.length-1]));}
    }
    return {id,title:"Postfix evaluation",kind:"stack",frames};
  }
  if(id==="queue" || id==="circular") {
    const a=["·","·","·"],frames:Frame[]=[frame("Empty queue","Capacity is three.",a)];
    let front=0,rear=0;
    for(const n of ["A","B","C"]) {a[rear]=n;frames.push(frame("Enqueue "+n,"Write at rear index "+rear+".",a,[rear]));rear=(rear+1)%3;}
    a[front]="·";frames.push(frame("Dequeue A","Remove the front item at index "+front+".",a,[front]));front=(front+1)%3;
    if(id==="circular") {a[rear]="D";frames.push(frame("Enqueue D","Rear wraps to index "+rear+"; front is "+front+".",a,[rear]));}
    return {id,title:id==="circular"?"Circular queue":"Queue enqueue and dequeue",kind:"queue",frames};
  }
  if(id==="hash") {
    const a=["·","·","·","·","·"],frames:Frame[]=[frame("Empty hash table","Use h(k) = k mod 5 and linear probing.",a)];
    for(const k of [12,7,9]) {let i=k%5;frames.push(frame("Hash "+k,"Initial index is "+i+".",a,[i]));
      while(a[i]!=="·") {i=(i+1)%5;frames.push(frame("Probe next slot","Collision. Check index "+i+".",a,[i]));}
      a[i]=String(k);frames.push(frame("Insert "+k,"Store at index "+i+".",a,[i]));}
    return {id,title:"Hashing with linear probing",kind:"array",frames};
  }
  if(id==="recursion") {
    const a:string[]=[],frames:Frame[]=[frame("Start","Compute factorial(4).",a)];
    for(let n=4;n>=0;n--) {a.push("f("+n+")");frames.push(frame("Call f("+n+")",n===0?"Base case returns 1.":"Wait for f("+ (n-1)+").",a,[a.length-1]));}
    let value=1; a.pop();frames.push(frame("Return 1","The base case finishes.",a,[a.length-1]));
    for(let n=1;n<=4;n++) {value*=n;a.pop();frames.push(frame("Return "+value,"Multiply "+n+" by the previous result.",a,a.length?[a.length-1]:[]));}
    return {id,title:"Recursive factorial call stack",kind:"stack",frames};
  }
  if(id==="list-array" || id==="linked") {
    const a=["A","B","C"],frames:Frame[]=[frame("Start","Read the list from left to right.",a)];
    if(id==="linked") {
      frames.push(frame("Create X","Allocate X and point its next link to B.",["A","B","C","X → B"],[3]));
      a.splice(1,0,"X");frames.push(frame("Link A to X","The chain now preserves B and C.",a,[0,1]));
      a.splice(2,1);frames.push(frame("Remove B","Change X.next to C.",a,[1,2]));
    } else {
      a.push("·");frames.push(frame("Reserve a slot","The array has room for one more item.",a,[3]));
      a[3]="C";frames.push(frame("Shift C","Move C right.",a,[3]));
      a[2]="B";frames.push(frame("Shift B","Move B right.",a,[2]));
      a[1]="X";frames.push(frame("Insert X","The list is A, X, B, C.",a,[1]));
    }
    return {id,title:id==="linked"?"Linked list insertion and deletion":"Array list insertion",kind:"list",frames};
  }
  const a=[2,4,6,8],frames=a.map((v,i)=>frame("Read index "+i,"Array access takes constant time.",a,[i]));
  return {id:"array",title:"Array access",kind:"array",frames};
}
const graphEdges: Edge[]=[[0,1,2],[0,2,3],[1,2,2],[1,3,5],[2,3,1]];
const graphPositions: [number,number][]=[[55,110],[155,35],[155,185],[260,110]];
function graph(id:string): Trace {
  const values=["A","B","C","D"], frames:Frame[]=[];
  const save=(action:string,detail:string,active:number[],chosen:number[],v=values) =>
    frames.push(frame(action,detail,v,active,{edges:graphEdges,chosen:[...chosen],positions:graphPositions}));
  const adj=values.map(()=>[] as number[]);
  graphEdges.forEach(([a,b],i)=>{adj[a].push(i);adj[b].push(i);});
  const other=(e:number,n:number)=>graphEdges[e][0]===n?graphEdges[e][1]:graphEdges[e][0];
  if(id==="bfs" || id==="dfs") {
    const seen=new Set<number>(), chosen:number[]=[];
    save("Start","Begin at A. Neighbours are considered in alphabetical order.",[0],chosen);
    if(id==="bfs") {
      const q=[0];seen.add(0);
      while(q.length) {const n=q.shift()!;save("Visit "+values[n],"Queue: "+q.map(x=>values[x]).join(", "),[n],chosen);
        for(const e of adj[n]) {const v=other(e,n);if(!seen.has(v)){seen.add(v);q.push(v);chosen.push(e);}}}
    } else {
      function visit(n:number) {seen.add(n);save("Visit "+values[n],"Explore the next unvisited neighbour.",[n],chosen);
        for(const e of adj[n]) {const v=other(e,n);if(!seen.has(v)){chosen.push(e);visit(v);}}}
      visit(0);
    }
    save("Traversal complete","Highlighted edges form the traversal tree.",[],chosen);
  } else if(id==="kruskal") {
    const parent=[0,1,2,3],chosen:number[]=[];
    const find=(n:number):number=>parent[n]===n?n:(parent[n]=find(parent[n]));
    save("Sort edges","Consider edges in increasing weight order.",[],chosen);
    for(const e of graphEdges.map((_,i)=>i).sort((a,b)=>graphEdges[a][2]-graphEdges[b][2])) {
      const [a,b,w]=graphEdges[e];
      if(find(a)===find(b)) {save("Skip "+values[a]+"–"+values[b],"Weight "+w+" would create a cycle.",[a,b],chosen);continue;}
      parent[find(a)]=find(b);chosen.push(e);save("Add "+values[a]+"–"+values[b],"Total weight "+chosen.reduce((s,k)=>s+graphEdges[k][2],0)+".",[a,b],chosen);
      if(chosen.length===3) break;
    }
  } else {
    const dist=[0,Infinity,Infinity,Infinity],prev=[-1,-1,-1,-1],done=new Set<number>(),chosen:number[]=[];
    const display=()=>id==="dijkstra"?dist.map((v,i)=>values[i]+":"+ (Number.isFinite(v)?v:"∞")):values;
    save("Start at A",id==="dijkstra"?"Set distance to A to zero.":"Grow the tree from A.",[0],chosen,display());
    for(let count=0;count<4;count++) {
      let n=-1;
      for(let i=0;i<4;i++) if(!done.has(i)&&(n<0||dist[i]<dist[n])) n=i;
      if(n<0||!Number.isFinite(dist[n]))break;
      done.add(n);if(prev[n]>=0)chosen.push(prev[n]);
      save("Settle "+values[n],id==="dijkstra"?"Shortest distance is "+dist[n]+".":"Add the cheapest connecting edge.",[n],chosen,display());
      for(const e of adj[n]) {const v=other(e,n),w=graphEdges[e][2];if(done.has(v))continue;
        const cost=id==="dijkstra"?dist[n]+w:w;
        if(cost<dist[v]){dist[v]=cost;prev[v]=e;save("Update "+values[v],"New "+(id==="dijkstra"?"distance":"edge cost")+" is "+cost+".",[v],chosen,display());}
      }
    }
  }
  return {id,title:({bfs:"Breadth-first search",dfs:"Depth-first search",prim:"Prim’s minimum spanning tree",kruskal:"Kruskal’s minimum spanning tree",dijkstra:"Dijkstra shortest paths"} as Record<string,string>)[id],kind:"graph",frames};
}
function floyd():Trace {
  const d=[[0,2,3,Infinity],[2,0,2,5],[3,2,0,1],[Infinity,5,1,0]],frames:Frame[]=[];
  const snap=()=>d.flat().map(v=>Number.isFinite(v)?String(v):"∞");
  frames.push(frame("Initial distances","Rows and columns are A, B, C, D.",snap()));
  for(let k=0;k<4;k++) {let changes=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(d[i][k]+d[k][j]<d[i][j]){d[i][j]=d[i][k]+d[k][j];changes++;frames.push(frame("Update "+ "ABCD"[i]+" → "+"ABCD"[j],"Route through "+"ABCD"[k]+" gives "+d[i][j]+".",snap(),[i*4+j]));}
    if(!changes)frames.push(frame("Finish via "+"ABCD"[k],"No shorter route found for this intermediate vertex.",snap()));}
  return {id:"floyd",title:"Floyd–Warshall all-pairs shortest paths",kind:"matrix",frames};
}
function tree(id:string):Trace {
  const values=["5","2","9","7"], edges:Edge[]=[[0,1,0],[0,2,0],[2,3,0]];
  const positions:[number,number][]=[[150,28],[68,105],[232,105],[184,185]];
  const order=id==="preorder"?[0,1,2,3]:id==="postorder"?[1,3,2,0]:[1,0,3,2];
  if(id==="bst") {
    const frames=values.map((_,i)=>frame("Insert "+values[i],"Compare with the current node and follow the smaller or larger branch.",values.slice(0,i+1),[i],{
      edges:edges.filter(([a,b])=>a<=i&&b<=i),positions:positions.slice(0,i+1)}));
    return {id,title:"Binary search tree insertion",kind:"tree",frames};
  }
  return {id,title: id[0].toUpperCase()+id.slice(1)+" traversal",kind:"tree",frames:order.map((n,i)=>frame("Visit "+values[n],"Output so far: "+order.slice(0,i+1).map(x=>values[x]).join(", ")+".",values,[n],{edges,positions}))};
}
function avl():Trace {
  const f=(action:string,detail:string,values:string[],edges:Edge[],positions:[number,number][],active:number[])=>frame(action,detail,values,active,{edges,positions});
  return {id:"avl",title:"AVL right rotation",kind:"tree",frames:[
    f("Insert 30","The root is balanced.",["30"],[],[[150,28]],[0]),
    f("Insert 20","The left subtree grows.",["30","20"],[[0,1,0]],[[150,28],[70,105]],[1]),
    f("Insert 10","Balance factor at 30 is +2. Rotate right.",["30","20","10"],[[0,1,0],[1,2,0]],[[150,28],[70,105],[32,185]],[0]),
    f("Rotate right","20 becomes the root and both children are balanced.",["30","20","10"],[[1,0,0],[1,2,0]],[[232,105],[150,28],[68,105]],[1]),
  ]};
}
export function makeTrace(id:string):Trace {
  if(["shell","heap","radix"].includes(id)) return extraSort(id);
  if(id==="hanoi"||id==="fibonacci") return recursiveExtra(id);
  if(id==="prefix"||id==="infix") return expression(id);
  if(id==="closure") return closure();
  if(id==="huffman") return huffman();
  if(["bubble","selection","insertion","merge","quick","exchange"].includes(id)) return sorting(id,({bubble:"Bubble sort",selection:"Selection sort",insertion:"Insertion sort",merge:"Merge sort",quick:"Quick sort",exchange:"Exchange sort"} as Record<string,string>)[id]);
  if(id==="linear"||id==="binary") return search(id==="binary");
  if(["bfs","dfs","prim","kruskal","dijkstra"].includes(id)) return graph(id);
  if(id==="floyd") return floyd();
  if(id==="avl") return avl();
  if(["bst","inorder","preorder","postorder"].includes(id)) return tree(id);
  return operations(id);
}

function extraSort(id:string):Trace {
  const a=id==="radix"?[45,12,32,7,23]:[5,3,4,1,2];
  const frames:Frame[]=[frame("Start","Read the input array.",a)];
  const save=(action:string,detail:string,active:number[]=[])=>frames.push(frame(action,detail,a,active));
  if(id==="shell") {
    for(let gap=Math.floor(a.length/2);gap>0;gap=Math.floor(gap/2)) {
      save("Gap "+gap,"Insertion-sort elements separated by this gap.");
      for(let i=gap;i<a.length;i++){const key=a[i];let j=i;
        while(j>=gap&&a[j-gap]>key){a[j]=a[j-gap];save("Shift","Move the larger value by the gap.",[j-gap,j]);j-=gap;}
        a[j]=key;save("Insert "+key,"Place the held value in its gap group.",[j]);}
    }
  } else if(id==="heap") {
    const sift=(root:number,n:number)=>{
      while(true){let largest=root,l=2*root+1,r=l+1;
        if(l<n&&a[l]>a[largest])largest=l;
        if(r<n&&a[r]>a[largest])largest=r;
        if(largest===root)break;
        [a[root],a[largest]]=[a[largest],a[root]];save("Sift down","Restore the max-heap property.",[root,largest]);root=largest;
      }
    };
    for(let i=Math.floor(a.length/2)-1;i>=0;i--)sift(i,a.length);
    for(let end=a.length-1;end>0;end--){[a[0],a[end]]=[a[end],a[0]];save("Move maximum","Place the root at the end of the heap.",[0,end]);sift(0,end);}
  } else {
    for(let place=1;Math.max(...a)>=place;place*=10) {
      const bins:number[][]=Array.from({length:10},()=>[]);
      for(let i=0;i<a.length;i++){const digit=Math.floor(a[i]/place)%10;bins[digit].push(a[i]);save("Bucket "+digit,"Place "+a[i]+" in the bucket for this digit.",[i]);}
      a.splice(0,a.length,...bins.flat());save("Collect buckets","Read buckets from 0 to 9, keeping their internal order.");
    }
  }
  save("Sorted","The values are in ascending order.");
  return {id,title:({shell:"Shell sort",heap:"Heap sort",radix:"Radix sort"} as Record<string,string>)[id],kind:"array",frames};
}
function recursiveExtra(id:string):Trace {
  if(id==="hanoi") {
    const rods:number[][]=[[3,2,1],[],[]],frames:Frame[]=[];
    const snap=(action:string,detail:string,active:number[]=[])=>frames.push(frame(action,detail,rods.map(r=>r.join(" ")||"·"),active));
    snap("Start","Move three disks from A to C using B.");
    function move(n:number,a:number,b:number,c:number){if(!n)return;move(n-1,a,c,b);
      rods[c].push(rods[a].pop()!);snap("Move disk "+n,"Move from "+"ABC"[a]+" to "+"ABC"[c]+".",[a,c]);move(n-1,b,a,c);}
    move(3,0,1,2);return {id,title:"Tower of Hanoi",kind:"rods",frames};
  }
  const stack:string[]=[],frames:Frame[]=[];
  function fib(n:number):number {
    stack.push("f("+n+")");frames.push(frame("Call f("+n+")","Push a call frame.",stack,[stack.length-1]));
    const result=n<2?n:fib(n-1)+fib(n-2);
    stack.pop();frames.push(frame("Return "+result,"f("+n+") returns "+result+".",stack,stack.length?[stack.length-1]:[]));return result;
  }
  fib(4);return {id,title:"Fibonacci recursion",kind:"stack",frames};
}
function expression(id:string):Trace {
  if(id==="prefix") {
    const a:number[]=[],frames:Frame[]=[frame("Start","Read prefix + 8 * 3 2 from right to left.",a)];
    for(const x of ["2","3","*","8","+"]){
      if(x==="*"||x==="+"){const l=a.pop()!,r=a.pop()!;a.push(x==="*"?l*r:l+r);frames.push(frame("Apply "+x,l+" "+x+" "+r,a,[a.length-1]));}
      else {a.push(+x);frames.push(frame("Push "+x,"Push the operand.",a,[a.length-1]));}
    }
    return {id,title:"Prefix evaluation",kind:"stack",frames};
  }
  const stack:string[]=[],out:string[]=[],frames:Frame[]=[frame("Start","Convert A + B * C to postfix.",stack)];
  const prec:Record<string,number>={"+":1,"*":2};
  for(const token of ["A","+","B","*","C"]) {
    if(token in prec){while(stack.length&&prec[stack.at(-1)!]>=prec[token])out.push(stack.pop()!);stack.push(token);}
    else out.push(token);
    frames.push(frame("Read "+token,"Output: "+out.join(" "),stack,stack.length?[stack.length-1]:[]));
  }
  while(stack.length){out.push(stack.pop()!);frames.push(frame("Pop operator","Output: "+out.join(" "),stack));}
  return {id,title:"Infix to postfix",kind:"stack",frames};
}
function closure():Trace {
  const a=[[1,1,0,0],[0,1,1,0],[0,0,1,1],[0,0,0,1]],frames:Frame[]=[];
  const snap=()=>a.flat();
  frames.push(frame("Initial reachability","Rows and columns are A, B, C and D.",snap()));
  for(let k=0;k<4;k++){
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(!a[i][j]&&a[i][k]&&a[k][j]){
      a[i][j]=1;frames.push(frame("Reach "+"ABCD"[j]+" from "+"ABCD"[i],"A path exists through "+"ABCD"[k]+".",snap(),[i*4+j]));
    }
    frames.push(frame("Finish via "+"ABCD"[k],"Update reachability using this intermediate vertex.",snap()));
  }
  return {id:"closure",title:"Warshall transitive closure",kind:"matrix",frames};
}
function huffman():Trace {
  const nodes=[{label:"A",w:2},{label:"B",w:3},{label:"C",w:7},{label:"D",w:8}];
  const snap=()=>nodes.map(n=>n.label+":"+n.w);
  const frames:Frame[]=[frame("Start","Each symbol starts as a leaf with its frequency.",snap())];
  while(nodes.length>1){nodes.sort((a,b)=>a.w-b.w);
    const a=nodes.shift()!,b=nodes.shift()!;
    nodes.push({label:"("+a.label+b.label+")",w:a.w+b.w});
    frames.push(frame("Merge "+a.label+" and "+b.label,"Combine the two lowest frequencies into a parent of weight "+(a.w+b.w)+".",snap(),[nodes.length-1]));
  }
  return {id:"huffman",title:"Huffman tree construction",kind:"list",frames};
}
