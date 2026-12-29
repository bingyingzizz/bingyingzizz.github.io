# 紧投射对象上的计算 $\implies$ 对称幺半张量积
`imp.solid-tensor` · 推出 · strong 边 · 根 `../`

`cor.solid-compact-generators` 固态阿贝尔群的紧投射对象 + `thm.solid-derived` 固态复形与导出范畴 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 + `prop.free-abelian-sheaf-flat` 自由阿贝尔层平坦 + `prop.free-sheaf-tensor` 自由对象的张量积 + `prop.derived-abelian-sheaf-tensor-hom-adjunction` 阿贝尔层的导出张量与内 Hom 伴随 → `thm.solid-tensor` 固态张量积

$$\underline{\operatorname{Hom}}(\mathbb Z[S]^{\blacksquare},B)(T)
\longrightarrow \underline{\operatorname{Hom}}(\mathbb Z[S],B)(T)$$
为同构。这是 `cor.solid-compact-generators` 第四项取零次上同调的结果。由对称性再替换另一因子，得到 $L(M\otimes N)\simeq L(LM\otimes LN)$。这一比较由反射的单位诱导，故结合、对称及单位约束均可沿它从原张量积传递，各相容图由原相容图给出。

> 续见 proofs/imp.solid-tensor.4.md
