# 紧投射对象上的计算 $\implies$ 对称幺半张量积
`imp.solid-tensor` · 推出 · strong 边 · 根 `../`

`cor.solid-compact-generators` 固态阿贝尔群的紧投射对象 + `thm.solid-derived` 固态复形与导出范畴 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 + `prop.free-abelian-sheaf-flat` 自由阿贝尔层平坦 + `prop.free-sheaf-tensor` 自由对象的张量积 + `prop.derived-abelian-sheaf-tensor-hom-adjunction` 阿贝尔层的导出张量与内 Hom 伴随 → `thm.solid-tensor` 固态张量积

**每次只替换一个因子。** 先证
$$L(M\otimes N)\longrightarrow L(LM\otimes N)$$
为同构。由 `thm.solid-abelian`，固态对象的含入保余极限；反射和张量各自为左伴随。两边对各变量都保余极限，且每个对象都是生成元直和间某映射的余核，因此可在自由生成元 $M=\mathbb Z[S]$、$N=\mathbb Z[T]$ 上检验，其中 $S,T$ 极不连通且紧 Hausdorff。由伴随性，对任一固态群 $B$ 测试，就是要证


> 续见 proofs/imp.solid-tensor.3.md
