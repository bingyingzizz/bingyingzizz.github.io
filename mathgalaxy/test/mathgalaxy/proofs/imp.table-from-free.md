# 两个归零加短正合列 $0\to\mathbb{Z}\to\mathbb{R}\to T\to0$ 决定全部九格
`imp.table-from-free` · 推出 · strong 边 · 根 `../`

`prop.cond-torus-exact` 圆群的凝聚态短正合列 + `prop.rhom-ze-powers` 离散空间上自由模的导出 Hom + `prop.rhom-banach-discrete-zero` 有限维实向量群到离散群的导出 Hom 消失 + `prop.rhom-chaus-banach-zero` 紧阿贝尔群到实 Banach 空间的导出 Hom 消失 → `table.rhom-zrt` 整数群、实数群与圆群的导出 Hom

以下都是凝聚态阿贝尔群中的内部 $\operatorname{RHom}$，$T=\mathbb{R}/\mathbb{Z}$。

**短正合列。** 由 `prop.cond-torus-exact`，凝聚态阿贝尔群中有短正合列 $0\to\mathbb Z\to\mathbb R\to T\to0$。以下分别在两个变量中使用它给出的导出三角。

**第一行。** 在 `prop.rhom-ze-powers` 中令离散集只有一个元素，就有 $\operatorname{RHom}(\mathbb Z,N)\cong N[0]$。依次取 $N=\mathbb Z,\mathbb R,T$ 即得。

> 续见 proofs/imp.table-from-free.2.md
