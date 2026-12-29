# 两层的基逐对相乘，反向限制线性无关组的长度
`imp.mg4h1-tower-degree-support` · 推出 · strong 边 · 根 `../`

`def.vs` 代数基 + `thm.dimension` 维数良定义 + `thm.steinitz` Steinitz 交换引理 → `thm.tower-degree` 有限扩张的塔式次数公式

**两层有限推出整体有限。** 取 $E/F$ 的一组基 $a_1,\ldots,a_r$ 与 $K/E$ 的一组基 $b_1,\ldots,b_s$。任取 $x\in K$，写 $x=\sum_j e_jb_j$，其中 $e_j\in E$，再写 $e_j=\sum_i c_{ij}a_i$，其中 $c_{ij}\in F$。于是 $x=\sum_{i,j}c_{ij}a_ib_j$，所以各 $a_ib_j$ 在 $F$ 上张成 $K$。

若 $\sum_{i,j}c_{ij}a_ib_j=0$，其中 $c_{ij}\in F$，则 $\sum_j\bigl(\sum_i c_{ij}a_i\bigr)b_j=0$。由各 $b_j$ 在 $E$ 上线性无关，对每个 $j$ 都有 $\sum_i c_{ij}a_i=0$。再由各 $a_i$ 在 $F$ 上线性无关，全部 $c_{ij}=0$。因此这 $rs$ 个乘积构成 $K$ 的一组 $F$-基。由维数良定义，$[K:F]=rs=[K:E][E:F]$。

> 续见 proofs/imp.mg4h1-tower-degree-support.2.md
