import { sortingCode } from "./sortingCode";
import type { SortId } from "./sortingLab";

export const sortLanguages = ["C", "C++", "Java", "Python"] as const;
export type SortLanguage = typeof sortLanguages[number];

const javaSwap = `static void swap(int[] a, int i, int j) {
    int t = a[i]; a[i] = a[j]; a[j] = t;
}`;
const javaInsert = `static void insertion(int[] a, int lo, int hi, int gap) {
    for (int i = lo + gap; i <= hi; i += gap) {
        int key = a[i], j = i;
        while (j - gap >= lo && a[j-gap] > key) {
            a[j] = a[j-gap]; j -= gap;
        }
        a[j] = key;
    }
}`;
const javaMerge = `static void merge(int[] a, int lo, int mid, int hi) {
    int[] temp = new int[hi-lo+1];
    int i = lo, j = mid+1, k = 0;
    while (i <= mid && j <= hi)
        temp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    while (i <= mid) temp[k++] = a[i++];
    while (j <= hi) temp[k++] = a[j++];
    for (int t = 0; t < k; t++) a[lo+t] = temp[t];
}`;
const javaBodies: Record<SortId,string> = {
  bubble: `${javaSwap}
static void sort(int[] a) {
    for (int end = a.length-1; end > 0; end--) {
        boolean changed = false;
        for (int i = 0; i < end; i++)
            if (a[i] > a[i+1]) { swap(a,i,i+1); changed = true; }
        if (!changed) break;
    }
}`,
  selection: `${javaSwap}
static void sort(int[] a) {
    for (int i = 0; i < a.length-1; i++) {
        int min = i;
        for (int j = i+1; j < a.length; j++)
            if (a[j] < a[min]) min = j;
        if (min != i) swap(a,i,min);
    }
}`,
  insertion: `${javaInsert}
static void sort(int[] a) {
    insertion(a,0,a.length-1,1);
}`,
  exchange: `${javaSwap}
static void sort(int[] a) {
    for (int i = 0; i < a.length-1; i++)
        for (int j = i+1; j < a.length; j++)
            if (a[i] > a[j]) swap(a,i,j);
}`,
  merge: `${javaMerge}
static void divide(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int mid = (lo+hi)/2;
    divide(a,lo,mid); divide(a,mid+1,hi);
    merge(a,lo,mid,hi);
}
static void sort(int[] a) { divide(a,0,a.length-1); }`,
  quick: `${javaSwap}
static void quick(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[hi], p = lo;
    for (int j = lo; j < hi; j++)
        if (a[j] <= pivot) { swap(a,p,j); p++; }
    swap(a,p,hi);
    quick(a,lo,p-1); quick(a,p+1,hi);
}
static void sort(int[] a) { quick(a,0,a.length-1); }`,
  heap: `${javaSwap}
static void sift(int[] a, int root, int n) {
    while (true) {
        int largest = root, l = 2*root+1, r = l+1;
        if (l < n && a[l] > a[largest]) largest = l;
        if (r < n && a[r] > a[largest]) largest = r;
        if (largest == root) return;
        swap(a,root,largest); root = largest;
    }
}
static void sort(int[] a) {
    for (int i = a.length/2-1; i >= 0; i--) sift(a,i,a.length);
    for (int end = a.length-1; end > 0; end--) {
        swap(a,0,end); sift(a,0,end);
    }
}`,
  shell: `${javaInsert}
static void sort(int[] a) {
    for (int gap = a.length/2; gap > 0; gap /= 2)
        for (int start = 0; start < gap; start++)
            insertion(a,start,a.length-1,gap);
}`,
  counting: `// Values must be between 0 and 999.
static void sort(int[] a) {
    int[] count = new int[1000];
    for (int v : a) count[v]++;
    int k = 0;
    for (int v = 0; v < count.length; v++)
        while (count[v]-- > 0) a[k++] = v;
}`,
  radix: `// Stable decimal digit passes for nonnegative integers.
static void sort(int[] a) {
    int max = 0;
    for (int v : a) if (v > max) max = v;
    int[] out = new int[a.length];
    for (int p = 1; max/p > 0; p *= 10) {
        int[] count = new int[10];
        for (int v : a) count[(v/p)%10]++;
        for (int d = 1; d < 10; d++) count[d] += count[d-1];
        for (int i = a.length-1; i >= 0; i--)
            out[--count[(a[i]/p)%10]] = a[i];
        System.arraycopy(out,0,a,0,a.length);
    }
}`,
  bucket: `${javaInsert}
// Ten buckets covering values 0 through 999.
static void sort(int[] a) {
    int[][] buckets = new int[10][a.length];
    int[] size = new int[10];
    for (int v : a) {
        int b = v/100; buckets[b][size[b]++] = v;
    }
    int k = 0;
    for (int b = 0; b < 10; b++) {
        insertion(buckets[b],0,size[b]-1,1);
        for (int j = 0; j < size[b]; j++) a[k++] = buckets[b][j];
    }
}`,
  cocktail: `${javaSwap}
static void sort(int[] a) {
    int lo = 0, hi = a.length-1;
    boolean changed = true;
    while (lo < hi && changed) {
        changed = false;
        for (int i = lo; i < hi; i++)
            if (a[i] > a[i+1]) { swap(a,i,i+1); changed = true; }
        hi--;
        if (!changed) break;
        changed = false;
        for (int i = hi; i > lo; i--)
            if (a[i-1] > a[i]) { swap(a,i-1,i); changed = true; }
        lo++;
    }
}`,
  comb: `${javaSwap}
static void sort(int[] a) {
    int gap = a.length;
    boolean changed = true;
    while (gap > 1 || changed) {
        gap = Math.max(1,(int)(gap/1.3)); changed = false;
        for (int i = 0; i+gap < a.length; i++)
            if (a[i] > a[i+gap]) { swap(a,i,i+gap); changed = true; }
    }
}`,
  gnome: `${javaSwap}
static void sort(int[] a) {
    int i = 1;
    while (i < a.length) {
        if (i == 0 || a[i] >= a[i-1]) i++;
        else { swap(a,i,i-1); i--; }
    }
}`,
  tim: `${javaInsert}
${javaMerge}
// Simplified Tim sort with fixed runs of four.
static void sort(int[] a) {
    int n = a.length, run = 4;
    for (int lo = 0; lo < n; lo += run)
        insertion(a,lo,Math.min(lo+run-1,n-1),1);
    for (int size = run; size < n; size *= 2)
        for (int lo = 0; lo+size < n; lo += 2*size)
            merge(a,lo,lo+size-1,Math.min(lo+2*size-1,n-1));
}`,
};

const pyInsert = `def insertion(a, lo, hi, gap=1):
    for i in range(lo + gap, hi + 1, gap):
        key, j = a[i], i
        while j - gap >= lo and a[j - gap] > key:
            a[j] = a[j - gap]
            j -= gap
        a[j] = key`;
const pyMerge = `def merge(a, lo, mid, hi):
    left, right = a[lo:mid + 1], a[mid + 1:hi + 1]
    i = j = 0
    for k in range(lo, hi + 1):
        if j == len(right) or (i < len(left) and left[i] <= right[j]):
            a[k] = left[i]
            i += 1
        else:
            a[k] = right[j]
            j += 1`;
const pyBodies: Record<SortId,string> = {
  bubble: `def sort(a):
    for end in range(len(a) - 1, 0, -1):
        changed = False
        for i in range(end):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                changed = True
        if not changed:
            break`,
  selection: `def sort(a):
    for i in range(len(a) - 1):
        smallest = i
        for j in range(i + 1, len(a)):
            if a[j] < a[smallest]:
                smallest = j
        a[i], a[smallest] = a[smallest], a[i]`,
  insertion: `${pyInsert}

def sort(a):
    insertion(a, 0, len(a) - 1)`,
  exchange: `def sort(a):
    for i in range(len(a) - 1):
        for j in range(i + 1, len(a)):
            if a[i] > a[j]:
                a[i], a[j] = a[j], a[i]`,
  merge: `${pyMerge}

def divide(a, lo, hi):
    if lo >= hi:
        return
    mid = (lo + hi) // 2
    divide(a, lo, mid)
    divide(a, mid + 1, hi)
    merge(a, lo, mid, hi)

def sort(a):
    divide(a, 0, len(a) - 1)`,
  quick: `def quick(a, lo, hi):
    if lo >= hi:
        return
    pivot, p = a[hi], lo
    for j in range(lo, hi):
        if a[j] <= pivot:
            a[p], a[j] = a[j], a[p]
            p += 1
    a[p], a[hi] = a[hi], a[p]
    quick(a, lo, p - 1)
    quick(a, p + 1, hi)

def sort(a):
    quick(a, 0, len(a) - 1)`,
  heap: `def sift(a, root, n):
    while True:
        largest = root
        left, right = 2 * root + 1, 2 * root + 2
        if left < n and a[left] > a[largest]:
            largest = left
        if right < n and a[right] > a[largest]:
            largest = right
        if largest == root:
            return
        a[root], a[largest] = a[largest], a[root]
        root = largest

def sort(a):
    n = len(a)
    for i in range(n // 2 - 1, -1, -1):
        sift(a, i, n)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        sift(a, 0, end)`,
  shell: `${pyInsert}

def sort(a):
    gap = len(a) // 2
    while gap > 0:
        for start in range(gap):
            insertion(a, start, len(a) - 1, gap)
        gap //= 2`,
  counting: `def sort(a):
    # Values must be between 0 and 999.
    counts = [0] * 1000
    for value in a:
        counts[value] += 1
    k = 0
    for value, count in enumerate(counts):
        for _ in range(count):
            a[k] = value
            k += 1`,
  radix: `def sort(a):
    # Stable passes from the least significant digit.
    maximum = max(a, default=0)
    place = 1
    while maximum // place > 0:
        buckets = [[] for _ in range(10)]
        for value in a:
            buckets[(value // place) % 10].append(value)
        a[:] = [value for bucket in buckets for value in bucket]
        place *= 10`,
  bucket: `${pyInsert}

def sort(a):
    # Ten buckets for values from 0 through 999.
    buckets = [[] for _ in range(10)]
    for value in a:
        buckets[value // 100].append(value)
    k = 0
    for bucket in buckets:
        insertion(bucket, 0, len(bucket) - 1)
        for value in bucket:
            a[k] = value
            k += 1`,
  cocktail: `def sort(a):
    lo, hi, changed = 0, len(a) - 1, True
    while lo < hi and changed:
        changed = False
        for i in range(lo, hi):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                changed = True
        hi -= 1
        if not changed:
            break
        changed = False
        for i in range(hi, lo, -1):
            if a[i - 1] > a[i]:
                a[i - 1], a[i] = a[i], a[i - 1]
                changed = True
        lo += 1`,
  comb: `def sort(a):
    gap, changed = len(a), True
    while gap > 1 or changed:
        gap = max(1, int(gap / 1.3))
        changed = False
        for i in range(len(a) - gap):
            if a[i] > a[i + gap]:
                a[i], a[i + gap] = a[i + gap], a[i]
                changed = True`,
  gnome: `def sort(a):
    i = 1
    while i < len(a):
        if i == 0 or a[i] >= a[i - 1]:
            i += 1
        else:
            a[i], a[i - 1] = a[i - 1], a[i]
            i -= 1`,
  tim: `${pyInsert}

${pyMerge}

def sort(a):
    # Simplified Tim sort using fixed runs of four.
    n, run = len(a), 4
    for lo in range(0, n, run):
        insertion(a, lo, min(lo + run - 1, n - 1))
    size = run
    while size < n:
        for lo in range(0, n - size, 2 * size):
            merge(a, lo, lo + size - 1, min(lo + 2 * size - 1, n - 1))
        size *= 2`,
};

function indent(text: string, spaces: number) {
  return text.split("\n").map(line=>line ? " ".repeat(spaces)+line : "").join("\n");
}
export function sortingLanguageCode(id: SortId, values: number[], language: SortLanguage) {
  const list=values.join(", ");
  if (language==="C") return sortingCode(id,values);
  if (language==="C++") {
    const helpers=sortingCode(id,values).split("int main(void)")[0].replace("#include <stdio.h>","#include <iostream>");
    return helpers + `int main() {
    int a[16] = {${list}};
    int n = ${values.length};
    sort(a, n);
    for (int i = 0; i < n; i++)
        std::cout << a[i] << " ";
    std::cout << '\\n';
    return 0;
}
`;
  }
  if (language==="Java") return `public class Main {
${indent(javaBodies[id],4)}

    public static void main(String[] args) {
        int[] a = {${list}};
        sort(a);
        System.out.println(java.util.Arrays.toString(a));
    }
}
`;
  return `${pyBodies[id]}

if __name__ == "__main__":
    a = [${list}]
    sort(a)
    print(a)
`;
}
