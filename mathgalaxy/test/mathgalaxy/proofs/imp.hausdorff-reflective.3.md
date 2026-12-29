# 取所有 Hausdorff 商所对应的等价关系的交
`imp.hausdorff-reflective` · 推出 · strong 边 · 根 `../`

`def.hausdorff` Hausdorff 空间 + `def.reflective-subcategory` 反射子范畴 + `def.quotient-topology` 商拓扑 + `prop.quotient-continuity` 商拓扑的开集与映射判据 → `prop.hausdorff-reflective` Hausdorff 空间是反射子范畴

**分离商点。** 记 $q:X\to X/E$ 为商映射。若 $q(x)\ne q(y)$，存在 $R\in\mathcal R$ 使 $q_R(x)\ne q_R(y)$。由 $E\subseteq R$，$q_R$ 经 $q$ 诱导连续映射 $X/E\to X/R$。沿它拉回这两个像点的不交开邻域，便分开了原来的两个商点。

**泛性质。** 每个上述 $f$ 都唯一分解为 $f=\bar f q$，其中 $\bar f([x])=f(x)$，连续性由商拓扑保证。对连续映射 $X\to Y$，后接 $Y$ 的商映射再作分解就得到商空间之间的诱导映射。分解的唯一性保证它保持恒等与复合，也保证上述对应对两端自然。
