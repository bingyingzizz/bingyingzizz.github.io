# 把锥沿伴随双射转置
`imp.right-adjoint-limits` · 推出 · strong 边 · 根 `../`

`prop.adjunction-naturality` 伴随双射的自然性 + `prop.limit-cone-unique` 极限锥之间的唯一同构 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjoint` 伴随函子 + `def.limit` 极限/余极限 → `thm.right-adjoint-preserves-limits` 伴随保极限与余极限

设 $F \dashv G$（伴随同构 $\varphi : \operatorname{Hom}_{\mathcal{D}}(F(X), Y) \xrightarrow{\sim} \operatorname{Hom}_{\mathcal{C}}(X, G(Y))$），$D : I \to \mathcal{D}$ 有极限 $(L, p_{i} : L \to D(i))_{i \in I}$。**要证**：$(G(L),\ G(p_{i}))_{i}$ 是图 $G\circ D$ 的极限（于是 $\varprojlim(G\circ D)$ 存在且 $G(\varprojlim D)\cong\varprojlim(G\circ D)$；不预先假设 $\varprojlim(G\circ D)$ 存在）。

> 续见 proofs/imp.right-adjoint-limits.2.md
