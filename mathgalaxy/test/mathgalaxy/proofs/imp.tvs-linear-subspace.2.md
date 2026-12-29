# 比较两种积拓扑，再限制两个运算
`imp.tvs-linear-subspace` · 推出 · strong 边 · 根 `../`

`def.topological-vector-space` 拓扑向量空间 + `prop.subspace-criterion` 子空间判据 + `def.product-topology` 积拓扑 + `def.subspace-topology` 子空间拓扑 + `prop.subspace-continuity` 子空间拓扑的映射判据 + `def.hausdorff` Hausdorff 空间 → `prop.tvs-linear-subspace` 拓扑向量空间的线性子空间

**两种积拓扑一致。** 取 $V$ 中的开集 $U_1,U_2$，有
$$(U_1\cap W)\times(U_2\cap W)=(U_1\times U_2)\cap(W\times W).$$
左边的集合组成 $W\times W$ 的积拓扑的一组基。$V\times V$ 的开集都是形如 $U_1\times U_2$ 的集合之并，与 $W\times W$ 取交后就是右边的集合之并，故右边的集合组成从 $V\times V$ 诱导的子空间拓扑的一组基。所以两种拓扑相同。同理，对 $\mathbb K$ 中的开集 $A$ 和 $V$ 中的开集 $U$，由
$$A\times(U\cap W)=(A\times U)\cap(\mathbb K\times W)$$
可知 $\mathbb K\times W$ 的积拓扑等于从 $\mathbb K\times V$ 诱导的子空间拓扑。

> 续见 proofs/imp.tvs-linear-subspace.3.md
