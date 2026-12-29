# 递归定理 + 替换公理 $\implies$ 每个良序集有唯一序型
`imp.wellorder-ordinal` · 推出 · strong 边 · 根 `../`

`thm.recursion-wellorder` 超限递归 + `ax.repl` 替换公理模式 + `thm.noself` 无自属集合 + `thm.ordinal-trichotomy` 序数可比 + `lem.wellorder-initial-segment` 良序的初始段引理 → `thm.wellorder-ordinal` 良序集的序型

**③ $F$ 是单射。** 反设存在 $v \ne w$ 使 $F(v) = F(w)$；由于 $\preceq$ 是全序，不妨 $v \prec w$。

由 ② 得 $F(v) \in F(w) = F(v)$，即 $F(v) \in F(v)$ —— 与 `thm.noself` 矛盾。现在若 $F(v)\in F(w)$，按递归式存在 $u\prec w$ 使 $F(v)=F(u)$。由单射性得 $v=u\prec w$，故 $F$ 也反射严格序。

**④ $\alpha := \operatorname{ran}\, F$ 是序数。** 由替换公理模式，$\alpha = \{ F(w) : w \in W \}$ 是集合。

> 续见 proofs/imp.wellorder-ordinal.3.md
