import type { SortId } from "./sortingLab";

const exchange = `static void swap(int *a, int *b) {
    int t = *a; *a = *b; *b = t;
}`;
const insertion = `static void insertion(int a[], int lo, int hi, int gap) {
    for (int i = lo + gap; i <= hi; i += gap) {
        int key = a[i], j = i;
        while (j - gap >= lo && a[j - gap] > key) {
            a[j] = a[j - gap]; j -= gap;
        }
        a[j] = key;
    }
}`;
const merge = `static void merge(int a[], int lo, int mid, int hi) {
    int temp[16], i = lo, j = mid + 1, k = 0;
    while (i <= mid && j <= hi)
        temp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    while (i <= mid) temp[k++] = a[i++];
    while (j <= hi) temp[k++] = a[j++];
    for (int t = 0; t < k; t++) a[lo + t] = temp[t];
}`;
const bodies: Record<SortId,string> = {
  bubble: `${exchange}
void sort(int a[], int n) {
    for (int end = n - 1; end > 0; end--) {
        int changed = 0;
        for (int i = 0; i < end; i++)
            if (a[i] > a[i+1]) {
                swap(&a[i], &a[i+1]); changed = 1;
            }
        if (!changed) break;
    }
}`,
  selection: `${exchange}
void sort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[min]) min = j;
        if (min != i) swap(&a[i], &a[min]);
    }
}`,
  insertion: `${insertion}
void sort(int a[], int n) {
    insertion(a, 0, n - 1, 1);
}`,
  exchange: `${exchange}
void sort(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] > a[j]) swap(&a[i], &a[j]);
}`,
  merge: `${merge}
static void divide(int a[], int lo, int hi) {
    if (lo >= hi) return;
    int mid = (lo + hi) / 2;
    divide(a, lo, mid); divide(a, mid + 1, hi);
    merge(a, lo, mid, hi);
}
void sort(int a[], int n) {
    divide(a, 0, n - 1);
}`,
  quick: `${exchange}
static void partitionSort(int a[], int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[hi], p = lo;
    for (int j = lo; j < hi; j++)
        if (a[j] <= pivot) { swap(&a[p], &a[j]); p++; }
    swap(&a[p], &a[hi]);
    partitionSort(a, lo, p - 1);
    partitionSort(a, p + 1, hi);
}
void sort(int a[], int n) {
    partitionSort(a, 0, n - 1);
}`,
  heap: `${exchange}
static void sift(int a[], int root, int n) {
    while (1) {
        int largest = root, l = 2*root + 1, r = l + 1;
        if (l < n && a[l] > a[largest]) largest = l;
        if (r < n && a[r] > a[largest]) largest = r;
        if (largest == root) return;
        swap(&a[root], &a[largest]); root = largest;
    }
}
void sort(int a[], int n) {
    for (int i = n/2 - 1; i >= 0; i--) sift(a, i, n);
    for (int end = n - 1; end > 0; end--) {
        swap(&a[0], &a[end]); sift(a, 0, end);
    }
}`,
  shell: `${insertion}
void sort(int a[], int n) {
    for (int gap = n/2; gap > 0; gap /= 2)
        for (int start = 0; start < gap; start++)
            insertion(a, start, n - 1, gap);
}`,
  counting: `/* Values must be in the range 0 to 999. */
void sort(int a[], int n) {
    int count[1000] = {0}, k = 0;
    for (int i = 0; i < n; i++) count[a[i]]++;
    for (int v = 0; v < 1000; v++)
        while (count[v]-- > 0) a[k++] = v;
}`,
  radix: `/* Nonnegative integers, stable digit passes. */
void sort(int a[], int n) {
    int max = 0, out[16];
    for (int i = 0; i < n; i++)
        if (a[i] > max) max = a[i];
    for (int p = 1; max/p > 0; p *= 10) {
        int count[10] = {0};
        for (int i = 0; i < n; i++) count[(a[i]/p)%10]++;
        for (int d = 1; d < 10; d++) count[d] += count[d-1];
        for (int i = n-1; i >= 0; i--)
            out[--count[(a[i]/p)%10]] = a[i];
        for (int i = 0; i < n; i++) a[i] = out[i];
    }
}`,
  bucket: `${insertion}
/* Ten buckets, each covering a range of 100. */
void sort(int a[], int n) {
    int buckets[10][16], size[10] = {0}, k = 0;
    for (int i = 0; i < n; i++) {
        int b = a[i]/100;
        buckets[b][size[b]++] = a[i];
    }
    for (int b = 0; b < 10; b++) {
        insertion(buckets[b], 0, size[b]-1, 1);
        for (int j = 0; j < size[b]; j++)
            a[k++] = buckets[b][j];
    }
}`,
  cocktail: `${exchange}
void sort(int a[], int n) {
    int lo = 0, hi = n - 1, changed = 1;
    while (lo < hi && changed) {
        changed = 0;
        for (int i = lo; i < hi; i++)
            if (a[i] > a[i+1]) {
                swap(&a[i], &a[i+1]); changed = 1;
            }
        hi--;
        if (!changed) break;
        changed = 0;
        for (int i = hi; i > lo; i--)
            if (a[i-1] > a[i]) {
                swap(&a[i-1], &a[i]); changed = 1;
            }
        lo++;
    }
}`,
  comb: `${exchange}
void sort(int a[], int n) {
    int gap = n, changed = 1;
    while (gap > 1 || changed) {
        gap = (int)(gap / 1.3);
        if (gap < 1) gap = 1;
        changed = 0;
        for (int i = 0; i + gap < n; i++)
            if (a[i] > a[i+gap]) {
                swap(&a[i], &a[i+gap]); changed = 1;
            }
    }
}`,
  gnome: `${exchange}
void sort(int a[], int n) {
    int i = 1;
    while (i < n) {
        if (i == 0 || a[i] >= a[i-1]) i++;
        else { swap(&a[i], &a[i-1]); i--; }
    }
}`,
  tim: `${insertion}
${merge}
/* Simplified Tim sort using fixed runs of four. */
void sort(int a[], int n) {
    int run = 4;
    for (int lo = 0; lo < n; lo += run) {
        int hi = lo + run - 1;
        insertion(a, lo, hi < n ? hi : n-1, 1);
    }
    for (int size = run; size < n; size *= 2)
        for (int lo = 0; lo + size < n; lo += 2*size) {
            int hi = lo + 2*size - 1;
            merge(a, lo, lo + size - 1, hi < n ? hi : n-1);
        }
}`,
};
export function sortingCode(id: SortId, values: number[]) {
  return `#include <stdio.h>

${bodies[id]}

int main(void) {
    int a[16] = {${values.join(", ")}};
    int n = ${values.length};
    sort(a, n);
    for (int i = 0; i < n; i++)
        printf("%d ", a[i]);
    printf("\\n");
    return 0;
}
`;
}
