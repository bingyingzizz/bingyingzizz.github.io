# 利用区间链加细计算差分
`imp.cech-interval-vanishing` · 推出 · strong 边 · 根 `../`

`prop.constant-sheaf-top` 拓扑空间上的常层就是离散空间的层 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `prop.cech-ordered-comparison` 有序 Čech 复形 + `lem.lebesgue-number` Lebesgue 数引理 → `prop.cech-interval-vanishing` 区间上没有高阶 Čech 上同调

任取开覆盖，由`lem.lebesgue-number`取其 Lebesgue 数 $\delta>0$。选正整数 $r$ 使 $4/(3r)<\delta$，用中心 $k/r$、半径 $2/(3r)$ 的开区间与 $[0,1]$ 的交 $I_k$ 作加细（$0\le k\le r$）。每一点距最近中心至多 $1/(2r)$，而每段直径至多 $4/(3r)$，故确为覆盖且加细了原覆盖。两段中心距小于 $4/(3r)$ 才相交，故仅相邻段相交，交集为非空连通区间。
由`prop.cech-ordered-comparison`可只取严格递增指标。由 `prop.constant-sheaf-top`，常层截面为局部常值函数，在非空连通区间上必为常值函数，空集上的截面群为零。记常层的系数群为 $A$，则仅有 

> 续见 proofs/imp.cech-interval-vanishing.2.md
