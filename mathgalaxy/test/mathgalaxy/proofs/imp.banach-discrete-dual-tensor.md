# 对偶化自由消解，逐列计算映射锥
`imp.banach-discrete-dual-tensor` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `prop.rhom-discrete-circle` 离散群到圆群的内部导出 Hom + `prop.exact-to-triangle` 正合列给出导出三角 + `def.mapping-cone` 映射锥 + `lem.rhom-torus-product` 圆群乘积到离散群的导出 Hom + `prop.discrete-cond-rhom-constant` 离散群的导出张量积与内部 Hom 的有限生成条件 → `prop.rhom-dual-tensor` 离散对偶的导出 Hom 与导出张量

取 $M$ 的自由消解 $0\to\mathbb{Z}^{(B)}\xrightarrow{\ f\ }\mathbb{Z}^{(A)}\to M\to0$，其中 $A$ 取 $M$ 的底集。由 `thm.pid-free-submodule`，关系子群是自由阿贝尔群，它的基可以用 $A$ 的子集 $B$ 作指标，故 $|B|\le|A|<\kappa$。设 $f(e_b)=\sum_{a}n_{ab}e_a$（对每个 $b$ 是有限和）。

> 续见 proofs/imp.banach-discrete-dual-tensor.2.md
