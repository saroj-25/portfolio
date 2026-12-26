export const sortMethods = [
  ["bubble","Bubble sort","Repeatedly compare adjacent values and swap those in the wrong order."],
  ["selection","Selection sort","Find the smallest remaining value and place it at the next position."],
  ["insertion","Insertion sort","Insert each value into the sorted part on its left."],
  ["exchange","Exchange sort","Compare each value with later values and exchange out-of-order pairs."],
  ["merge","Merge sort","Divide the array into halves and merge the sorted halves."],
  ["quick","Quick sort","Partition values around a pivot and sort the partitions."],
  ["heap","Heap sort","Build a max heap and repeatedly move its largest value to the end."],
  ["shell","Shell sort","Use decreasing gaps to insertion-sort groups of values."],
  ["counting","Counting sort","Count occurrences of each integer and rebuild the array in order."],
  ["radix","Radix sort","Sort by each decimal digit, starting with the least significant digit."],
  ["bucket","Bucket sort","Distribute values into ranges, sort each bucket and join them."],
  ["cocktail","Cocktail sort","Pass in both directions, swapping adjacent values that are out of order."],
  ["comb","Comb sort","Compare values at a shrinking gap until adjacent values are sorted."],
  ["gnome","Gnome sort","Move forward through ordered pairs and backward after a swap."],
  ["tim","Tim sort (simplified)","Sort small runs with insertion sort, then merge adjacent runs."],
] as const;
export type SortId = typeof sortMethods[number][0];
export type SortFrame = { values: number[]; active: number[]; done: number[]; message: string };
export function sortFrames(id: SortId, input: number[]): SortFrame[] {
  const a=[...input], frames:SortFrame[]=[], done=new Set<number>();
  const save=(message:string,active:number[]=[])=>frames.push({values:[...a],active:[...active],done:[...done],message});
  const swap=(i:number,j:number)=>{[a[i],a[j]]=[a[j],a[i]];save("Swap positions "+i+" and "+j+".",[i,j]);};
  const compare=(i:number,j:number)=>save("Compare "+a[i]+" and "+a[j]+".",[i,j]);
  const insert=(lo:number,hi:number,gap=1)=>{
    for(let i=lo+gap;i<=hi;i+=gap) {
      const key=a[i]; let j=i;
      save("Hold "+key+" for insertion.",[i]);
      while(j-gap>=lo && a[j-gap]>key) {a[j]=a[j-gap];save("Shift "+a[j]+" right.",[j-gap,j]);j-=gap;}
      a[j]=key;save("Insert "+key+".",[j]);
    }
  };
  function merge(lo:number,mid:number,hi:number) {
    const left=a.slice(lo,mid+1),right=a.slice(mid+1,hi+1);let l=0,r=0;
    save("Merge the two sorted ranges "+lo+"–"+mid+" and "+(mid+1)+"–"+hi+".",[lo,mid,hi]);
    for(let k=lo;k<=hi;k++) {
      a[k]=r>=right.length || (l<left.length && left[l]<=right[r]) ? left[l++] : right[r++];
      save("Write the next smallest value at "+k+".",[k]);
    }
  }
  const n=a.length;
  save("Start with the input array.");
  if(id==="bubble") {
    for(let end=n-1;end>0;end--) {
      let changed=false;
      for(let i=0;i<end;i++){compare(i,i+1);if(a[i]>a[i+1]){swap(i,i+1);changed=true;}}
      done.add(end);save("The largest remaining value is in place.",[end]);
      if(!changed)break;
    }
  } else if(id==="selection") {
    for(let i=0;i<n-1;i++){
      let min=i;
      for(let j=i+1;j<n;j++){compare(min,j);if(a[j]<a[min])min=j;}
      if(min!==i)swap(i,min);
      done.add(i);save("The next smallest value is in place.",[i]);
    }
  } else if(id==="exchange") {
    for(let i=0;i<n-1;i++){for(let j=i+1;j<n;j++){compare(i,j);if(a[i]>a[j])swap(i,j);}done.add(i);}
  } else if(id==="insertion") insert(0,n-1);
  else if(id==="shell") {
    for(let gap=Math.floor(n/2);gap>0;gap=Math.floor(gap/2)){
      save("Use gap "+gap+".");
      for(let start=0;start<gap;start++)insert(start,n-1,gap);
    }
  } else if(id==="merge") {
    const rec=(lo:number,hi:number)=>{if(lo>=hi)return;const mid=Math.floor((lo+hi)/2);rec(lo,mid);rec(mid+1,hi);merge(lo,mid,hi);};
    rec(0,n-1);
  } else if(id==="quick") {
    const rec=(lo:number,hi:number)=>{
      if(lo>hi)return;
      if(lo===hi){done.add(lo);return;}
      const pivot=a[hi];let p=lo;save("Choose pivot "+pivot+".",[hi]);
      for(let j=lo;j<hi;j++){compare(j,hi);if(a[j]<=pivot){if(p!==j)swap(p,j);p++;}}
      if(p!==hi)swap(p,hi);done.add(p);save("Pivot is in its final position.",[p]);
      rec(lo,p-1);rec(p+1,hi);
    };
    rec(0,n-1);
  } else if(id==="heap") {
    const sift=(root:number,size:number)=>{
      while(true){let largest=root;const l=2*root+1,r=l+1;
        if(l<size){compare(l,largest);if(a[l]>a[largest])largest=l;}
        if(r<size){compare(r,largest);if(a[r]>a[largest])largest=r;}
        if(largest===root)break;
        swap(root,largest);root=largest;
      }
    };
    for(let i=Math.floor(n/2)-1;i>=0;i--)sift(i,n);
    save("Max heap built.");
    for(let end=n-1;end>0;end--){swap(0,end);done.add(end);sift(0,end);}
  } else if(id==="counting") {
    const counts=Array<number>(1000).fill(0);
    for(let i=0;i<n;i++){counts[a[i]]++;save("Count value "+a[i]+".",[i]);}
    let k=0;
    for(let v=0;v<counts.length;v++)while(counts[v]-->0){a[k]=v;done.add(k);save("Write "+v+" at position "+k+".",[k]);k++;}
  } else if(id==="radix") {
    const max=Math.max(...a);
    for(let place=1;Math.floor(max/place)>0;place*=10){
      const buckets:number[][]=Array.from({length:10},()=>[]);
      for(let i=0;i<n;i++){buckets[Math.floor(a[i]/place)%10].push(a[i]);save("Group by digit at place "+place+".",[i]);}
      const out=buckets.flat();
      for(let i=0;i<n;i++){a[i]=out[i];save("Collect digit groups.",[i]);}
    }
  } else if(id==="bucket") {
    const buckets:number[][]=Array.from({length:10},()=>[]);
    for(let i=0;i<n;i++){buckets[Math.floor(a[i]/100)].push(a[i]);save("Place "+a[i]+" in bucket "+Math.floor(a[i]/100)+".",[i]);}
    let k=0;
    for(const b of buckets){b.sort((x,y)=>x-y);for(const v of b){a[k]=v;done.add(k);save("Collect sorted bucket value "+v+".",[k]);k++;}}
  } else if(id==="cocktail") {
    let lo=0,hi=n-1,changed=true;
    while(lo<hi&&changed){
      changed=false;
      for(let i=lo;i<hi;i++){compare(i,i+1);if(a[i]>a[i+1]){swap(i,i+1);changed=true;}}
      done.add(hi--);if(!changed)break;changed=false;
      for(let i=hi;i>lo;i--){compare(i-1,i);if(a[i-1]>a[i]){swap(i-1,i);changed=true;}}
      done.add(lo++);
    }
  } else if(id==="comb") {
    let gap=n,changed=true;
    while(gap>1||changed){
      gap=Math.max(1,Math.floor(gap/1.3));changed=false;save("Use gap "+gap+".");
      for(let i=0;i+gap<n;i++){compare(i,i+gap);if(a[i]>a[i+gap]){swap(i,i+gap);changed=true;}}
    }
  } else if(id==="gnome") {
    let i=1;
    while(i<n){
      if(i===0){i++;continue;}
      compare(i-1,i);
      if(a[i]>=a[i-1])i++;else{swap(i-1,i);i--;}
    }
  } else if(id==="tim") {
    const run=4;
    for(let lo=0;lo<n;lo+=run){save("Sort run starting at "+lo+".",[lo]);insert(lo,Math.min(lo+run-1,n-1));}
    for(let size=run;size<n;size*=2)for(let lo=0;lo+size<n;lo+=size*2)merge(lo,lo+size-1,Math.min(lo+size*2-1,n-1));
  }
  done.clear();for(let i=0;i<n;i++)done.add(i);
  save("Array sorted in ascending order.");
  return frames;
}
