# 对偶化自由消解，逐列计算映射锥
`imp.banach-discrete-dual-tensor` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `prop.rhom-discrete-circle` 离散群到圆群的内部导出 Hom + `prop.exact-to-triangle` 正合列给出导出三角 + `def.mapping-cone` 映射锥 + `lem.rhom-torus-product` 圆群乘积到离散群的导出 Hom + `prop.discrete-cond-rhom-constant` 离散群的导出张量积与内部 Hom 的有限生成条件 → `prop.rhom-dual-tensor` 离散对偶的导出 Hom 与导出张量

$\mathrm{pr}_b\circ f^{*}=\sum_a n_{ab}\,\mathrm{pr}_a$，拉回的可加性给出
$$(f^{*})^{*}\mathrm{pr}_b^{*}=\sum_a n_{ab}\,\mathrm{pr}_a^{*}.$$
所以 $(f^{*})^{*}$ 就是 $f\otimes\mathrm{id}_N:N^{(B)}\to N^{(A)}$ 平移到 $1$ 次。

> 续见 proofs/imp.banach-discrete-dual-tensor.5.md
