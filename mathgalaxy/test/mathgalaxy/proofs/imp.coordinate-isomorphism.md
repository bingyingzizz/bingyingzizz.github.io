# 比较基展开的系数
`imp.coordinate-isomorphism` · 推出 · strong 边 · 根 `../`

`prop.basis-unique-expansion` 基的唯一表示判据 + `def.coordinate` 坐标 → `prop.coordinate-isomorphism` 坐标同构

给定任意一列系数，用它们作线性组合所得向量的坐标正是原列，因为基展开唯一。反过来，用向量的坐标作同一线性组合就还原该向量。故两映射互逆。

若 $v,w$ 的坐标分别为 $(a_i),(b_i)$，则 $v+tw=\sum_i(a_i+tb_i)v_i$。再用唯一性，坐标列为 $(a_i+tb_i)$，所以坐标映射线性。空基时两边都只有零向量。

> **结论。**

设 $V$ 是域 $K$ 上的向量空间，$\mathcal B=(v_1,\ldots,v_n)$ 是 $V$ 的有序基。坐标映射
$$V\longrightarrow K^n,\qquad v\longmapsto[v]_{\mathcal B}$$
是线性同构，其逆把列 $(c_i)$ 送到 $\sum_i c_iv_i$。
