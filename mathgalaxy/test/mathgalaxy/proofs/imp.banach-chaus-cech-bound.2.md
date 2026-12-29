# 先在单条纤维上插入基点，再粘合近似原像
`imp.banach-chaus-cech-bound` · 推出 · strong 边 · 根 `../`

`prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.k-bounded-exact` K-有界正合 + `def.cech-complex` Čech 复形 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `thm.tietze-banach` Tietze 延拓（Banach 值） + `prop.normal-partition-unity` 正规性与单位分解 → `lem.banach-chaus-cech-bound` 实 Banach 系数的 Čech 估计

**纤维上的估计。** 对 $x\in S$ 选取 $t\in p^{-1}(x)$。在 $\pi_{n-1}^{-1}(x)$ 上令 $g_x(y_0,\ldots,y_{n-1})=f(t,y_0,\ldots,y_{n-1})$；当 $n=0$ 时即 $g_x(x)=f(t)$。在 $\pi_n^{-1}(x)$ 上展开微分，删去首项给出 $f$，其他各项比 $dg_x$ 中相应项多一个负号，故
$$f(y_0,\ldots,y_n)-(dg_x)(y_0,\ldots,y_n)=(df)(t,y_0,\ldots,y_n).$$
于是残差的范数至多为 $\|df\|$，无须预设 $f$ 是闭上链。

> 续见 proofs/imp.banach-chaus-cech-bound.3.md
