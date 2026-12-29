# 计算点的推前与茎的伴随，并检验左伴随反例
`imp.point-stalk-adjunction` · 推出 · strong 边 · 根 `../`

`prop.lex-continuous-topos-morphism` 保有限极限的连续函子与景态射 + `def.stalk` 茎与芽 + `prop.left-adjoint-unique` 左伴随唯一 + `def.sheaf` 层 + `def.natural-transformation` 自然变换 + `def.filtered-category` 滤过范畴 + `prop.filtered-exact` 滤过余极限正合 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 → `prop.topos-morphism-point` 点给出的拓扑斯态射

**一般没有左伴随。** 取 $X = \mathbb{R}$、$x = 0$，$T_{n}$ 是开区间 $(-1/n, 1/n)$ 表示的层：$U$ 含于该区间时 $T_{n}(U)$ 是单点，否则为空。每个茎 $(T_{n})_{0}$ 是单点。但 $\prod_{n} T_{n}(U)$ 非空要求 $U \subseteq \bigcap_{n} (-1/n, 1/n) = \{0\}$，即 $U = \emptyset$，故 $\bigl(\prod_{n} T_{n}\bigr)_{0} = \emptyset$。茎函子不保可数积；由 `thm.right-adjoint-preserves-limits`，它没有左伴随。
