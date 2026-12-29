# 用零因子与理想对应刻画商环
`imp.prime-ideal` · 推出 · strong 边 · 根 `../`

`prop.field-iff-trivial-ideals` 域的理想判据 + `prop.quotient-ring-construction` 商环的运算与自然投影 + `prop.quotient-ideal-correspondence` 商环的理想对应 + `def.prime-ideal` 素理想 + `def.int-domain` 整环 + `def.maximal-ideal` 极大理想 → `prop.prime-ideal` 素理想与极大理想

真理想不含 $1$，否则它吸收 $1$ 的一切倍数，就是整个环。由 `prop.quotient-ring-construction`，$A/P$ 和 $A/M$ 都是非零含幺交换环。

**(i)** 若 $P$ 素：设 $\bar a \bar b = 0$，即 $ab \in P$，则 $a \in P$ 或 $b \in P$，即 $\bar a = 0$ 或 $\bar b = 0$ —— $A/P$ 无零因子，是整环。

反之若 $A/P$ 是整环且 $ab \in P$，则 $\bar a \bar b = 0$，故 $\bar a = 0$ 或 $\bar b = 0$，即 $a\in P$ 或 $b\in P$，所以 $P$ 是素理想。

> 续见 proofs/imp.prime-ideal.2.md
