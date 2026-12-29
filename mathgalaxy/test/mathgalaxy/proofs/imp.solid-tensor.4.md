# 紧投射对象上的计算 $\implies$ 对称幺半张量积
`imp.solid-tensor` · 推出 · strong 边 · 根 `../`

`cor.solid-compact-generators` 固态阿贝尔群的紧投射对象 + `thm.solid-derived` 固态复形与导出范畴 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 + `prop.free-abelian-sheaf-flat` 自由阿贝尔层平坦 + `prop.free-sheaf-tensor` 自由对象的张量积 + `prop.derived-abelian-sheaf-tensor-hom-adjunction` 阿贝尔层的导出张量与内 Hom 伴随 → `thm.solid-tensor` 固态张量积

**导出张量。** 用 `thm.solid-derived` 的导出反射、导出张量和内导出 Hom 重复上面的比较，直接使用第四项，无需取零次上同调。此处含入正合且保直和，导出后仍保余极限，故只需在生成元及其平移上比较。对任意界内 投射有限集 $P$，第四项在单点取值，表明对任一固态复形的各次映射群，$\mathbb Z[P]\to\mathbb Z[P]^{\blacksquare}$ 诱导同构。所以右端已是左端的导出反射。又自由阿贝尔层是平坦的：与它张量是先逐对象取按该

> 续见 proofs/imp.solid-tensor.5.md
