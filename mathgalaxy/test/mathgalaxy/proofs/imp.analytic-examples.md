# 从固态张量的计算得到解析性
`imp.analytic-examples` · 推出 · strong 边 · 根 `../`

`def.analytic-ring` 解析环 + `thm.solid-derived` 固态复形与导出范畴 + `cor.solid-compact-generators` 固态阿贝尔群的紧投射对象 + `prop.solid-product-tensor` 整数群乘积的固态张量积 + `prop.solid-padic-evaluation` 在素数处求值的幂级数短正合列 + `thm.csz-free` 整值连续函数群的自由性 + `cor.gldim-pid` 主理想整环的整体维数 + `thm.solid-tensor` 固态张量积 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 → `prop.analytic-examples` 解析环的例子

令 $A$ 为相应的底层环。在两种情形下均有自然同构
$$\mathcal A[S]\simeq\mathbb Z[S]^{\blacksquare}\otimes^{L\blacksquare}A.$$
说明这个计算。由 `thm.csz-free` 将 $C(S,\mathbb Z)$ 写作基为 $I$ 的自由阿贝尔群。由 `prop.solid-product-tensor`，与 $\mathbb Z[S]^{\blacksquare}$ 作导出固态张量把 $\mathbb Z$ 送到 $\prod_I\mathbb Z$，且与直和交换。对离散 $A$，由 `cor.gldim-pid` 取长度至多一的自由

> 续见 proofs/imp.analytic-examples.2.md
