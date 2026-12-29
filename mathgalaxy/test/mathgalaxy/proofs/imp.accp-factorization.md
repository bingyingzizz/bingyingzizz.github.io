# 沿不能分解的因子构造严格升链
`imp.accp-factorization` · 推出 · strong 边 · 根 `../`

`prop.domain-cancellation` 整环的消去律 + `def.irreducible-element` 不可约元 + `def.principal-ideal` 主理想 + `def.dependent-choice` 依赖选择原理 + `def.accp-domain` 主理想升链条件（ACCP） → `prop.accp-factorization` 主理想升链条件保证不可约分解

若有非零非单位元 $a$ 无此分解，则 $a$ 必可约，否则它自身就给出长度为一的分解。写 $a=bc$，其中 $b,c$ 均非单位。两者若都有不可约分解，合并便得到 $a$ 的分解，故可交换两者使 $b$ 无此分解。

此时 $(a)\subseteq(b)$。若相等，则 $b=ad=bcd$，由整环的消去律得 $1=cd$，与 $c$ 非单位矛盾。令 $S$ 为所有无法分解的非零非单位元组成的集合。在 $S$ 上，令 $x$ 与 $y$ 相关当且仅当 $(x)$ 严格包含于 $(y)$。上面证明了每个 $x$ 都有这样的后继。由 `def.dependent-choice`，从 $a$ 出发可依次选出后继，得到无限严格上升的主理想链，与假设矛盾。
