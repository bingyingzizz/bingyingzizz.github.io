# 由稠密性确定映射，再比较两个复合
`imp.compactification-order` · 推出 · strong 边 · 根 `../`

`def.compactification` 紧化 + `def.hausdorff` Hausdorff 空间 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.compactification-order` 紧化的支配序

**唯一性。** 若 $p,q$ 都延拓给定的嵌入而 $p(y)\ne q(y)$，在 $K_2$ 中取这两个像点的不交开邻域 $U,V$。则 $p^{-1}(U)\cap q^{-1}(V)$ 是 $y$ 的开邻域，必与稠密集 $e_1(X)$ 相交。但两映射在该集上一致，矛盾。

**满射性。** $K_1$ 紧，$K_2$ 为 Hausdorff 空间，由 `prop.compact-hausdorff-closed-map` 知 $p(K_1)$ 闭。它包含稠密集 $e_2(X)$，故等于 $K_2$。

**反对称性。** 设反向也有支配映射 $q:K_2\to K_1$。复合 $qp$ 和 $K_1$ 的恒等映射都固定 $e_1(X)$，由唯一性它们相同。同理 $pq$ 也是恒等映射，故 $p$ 是同胚。反之，给出等价的同胚和它的逆就是两个方向的支配映射。

> 续见 proofs/imp.compactification-order.2.md
