# 比较两种积拓扑，再限制两个运算
`imp.tvs-linear-subspace` · 推出 · strong 边 · 根 `../`

`def.topological-vector-space` 拓扑向量空间 + `prop.subspace-criterion` 子空间判据 + `def.product-topology` 积拓扑 + `def.subspace-topology` 子空间拓扑 + `prop.subspace-continuity` 子空间拓扑的映射判据 + `def.hausdorff` Hausdorff 空间 → `prop.tvs-linear-subspace` 拓扑向量空间的线性子空间

**运算连续。** 于是含入 $W\times W\to V\times V$ 连续，它与 $V$ 的加法复合后仍连续。因为 $W$ 对加法封闭，这个复合取值于 $W$，由 `prop.subspace-continuity`，它作为到 $W$ 的映射也连续。这就是 $W$ 的加法。对含入 $\mathbb K\times W\to\mathbb K\times V$ 与 $V$ 的数乘作同样的论证，得到 $W$ 的数乘连续。

**Hausdorff 性。** 设 $x,y\in W$ 且 $x\ne y$。因为 $V$ 是 Hausdorff 空间，有不交开集 $U_1,U_2\subseteq V$ 分别含 $x,y$。$U_1\cap W$ 与 $U_2\cap W$ 就是 $W$ 中分离这两点的不交开集。

因此 $W$ 是拓扑向量空间。
