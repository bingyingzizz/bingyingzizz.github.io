# 在单点集处取伴随双射
`imp.forgetful-representable` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `def.representable` 表示函子 → `prop.forgetful-representable` 有自由函子时的可表示性

由 `def.adjoint`，伴随给出关于 $A$ 自然的双射
$$\operatorname{Hom}_{\mathcal C}(F(1),A)\cong\operatorname{Hom}_{\mathbf{Set}}(1,U(A)).$$
在单点集的唯一元素处求值，把映射 $1\to U(A)$ 与 $U(A)$ 的元素一一对应。对 $v:A\to A'$，先求值再作用 $U(v)$，与先后复合 $U(v)$ 再求值相同，故这个双射也关于 $A$ 自然。两者复合得到自然同构 $\operatorname{Hom}_{\mathcal C}(F(1),-)\cong U$，按 `def.representable`，$U$ 由 $F(1)$ 表示。∎
