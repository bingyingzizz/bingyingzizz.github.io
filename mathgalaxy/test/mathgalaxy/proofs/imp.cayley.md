# 由左乘作用把群嵌入对称群
`imp.cayley` · 推出 · strong 边 · 根 `../`

`prop.action-permutations` 群作用与置换表示 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 → `thm.cayley` Cayley 定理

**第一步：左乘是作用。** 令 $G\times G\to G$ 把 $(g,h)$ 送到 $gh$。则 $e h = h$、$(g_1g_2)h = g_1(g_2 h)$，故它是 $G$ 在自身上的作用。于是由 `prop.action-permutations`，它对应同态

$$\rho : G \to \operatorname{Sym}(G), \qquad g \mapsto (h \mapsto gh).$$

**第二步：每个 $\rho(g)$ 是双射。** 逆是 $h \mapsto g^{-1}h$。

> 续见 proofs/imp.cayley.2.md
