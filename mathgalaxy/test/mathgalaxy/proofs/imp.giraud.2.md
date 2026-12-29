# 标准层可表、比较引理与左正合反射依次衔接
`imp.giraud` · 推出 · strong 边 · 根 `../`

`prop.canonical-sheaf-representability` 拓扑斯上标准层的可表性 + `prop.generating-site-comparison` 拓扑生成满子景的比较引理 + `def.canonical-topology` 标准拓扑 + `lem.yoneda` 米田引理 + `thm.equivalence-criterion` 等价函子的判据 + `thm.sheafification` 层化 + `prop.lex-reflection-topos` 预层范畴的左正合反射与拓扑斯公理 → `thm.giraud` Giraud 定理

**(2) $\implies$ (3)。** 由 `def.canonical-topology`，每个可表预层都是标准层。由 `lem.yoneda` 和 (2)，$\mathcal T\to\mathbf{Sh}(\mathcal T)$ 全忠实且本质满，故由 `thm.equivalence-criterion` 为等价。小拓扑生成族张成的满子范畴 $\mathcal C$ 由局部小性是小范畴。给 $\mathcal C$ 赋予 `prop.generating-site-comparison` 中的拓扑，该命题给出 $\mathbf{Sh}(\mathcal T)\simeq\mathbf{Sh}(\mathcal C)$。

**(3) $\implies$ (4)。** 层是预层的满子范畴，`thm.sheafification` 给出保持有限极限的反射。

> 续见 proofs/imp.giraud.3.md
