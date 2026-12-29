# 计算点的推前与茎的伴随，并检验左伴随反例
`imp.point-stalk-adjunction` · 推出 · strong 边 · 根 `../`

`prop.lex-continuous-topos-morphism` 保有限极限的连续函子与景态射 + `def.stalk` 茎与芽 + `prop.left-adjoint-unique` 左伴随唯一 + `def.sheaf` 层 + `def.natural-transformation` 自然变换 + `def.filtered-category` 滤过范畴 + `prop.filtered-exact` 滤过余极限正合 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 → `prop.topos-morphism-point` 点给出的拓扑斯态射

**伴随。** 由 `def.stalk` 取茎的余极限定义。态射 $T \to x_{*}E$ 是与限制相容的一族自然变换分量：$x \notin U$ 处分量唯一，$x \in U$ 处是与限制相容的 $T(U) \to E$，即图 $\bigl(T(U)\bigr)_{U \ni x}$ 的余锥。故
$$\operatorname{Hom}(T, x_{*}E) \cong \operatorname{Hom}(T_{x}, E),$$
对 $T, E$ 自然。$x$ 的开邻域按反包含构成滤过范畴（$X$ 是邻域；两个邻域的交是公共上界；平行态射自动相等）。由 `prop.filtered-exact` 与层的有限极限逐点计算，

> 续见 proofs/imp.point-stalk-adjunction.3.md
