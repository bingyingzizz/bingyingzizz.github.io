# 把锥沿伴随双射转置
`imp.right-adjoint-limits` · 推出 · strong 边 · 根 `../`

`prop.adjunction-naturality` 伴随双射的自然性 + `prop.limit-cone-unique` 极限锥之间的唯一同构 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjoint` 伴随函子 + `def.limit` 极限/余极限 → `thm.right-adjoint-preserves-limits` 伴随保极限与余极限

首先 $G(p_{i}) : G(L) \to G(D(i))$ 构成 $G\circ D$ 的锥（$G$ 是函子，$p_{i}$ 相容）。记 $\operatorname{Cone}(T,H)$ 为以 $T$ 为顶点的图 $H$ 的锥集。对任意 $X\in\mathcal C$，考虑把 $h:X\to G(L)$ 送到锥 $(G(p_i)\circ h)_i$ 的映射

$$\operatorname{Hom}_{\mathcal C}(X,G(L))\longrightarrow\operatorname{Cone}(X,G\circ D).$$

它是双射：由伴随的自然性，对 $k : F(X) \to L$ 有 $\varphi(p_{i}\circ k) = G(p_{i})\circ\varphi(k)$。于是该映射与下面三个双射的复合一致：

> 续见 proofs/imp.right-adjoint-limits.3.md
