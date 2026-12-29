# 由素性和消去律排除中间理想
`imp.mg4h1-pid-prime-maximal` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.prime-ideal` 素理想 + `prop.domain-cancellation` 整环的消去律 + `def.maximal-ideal` 极大理想 → `prop.pid-prime-maximal` PID 的非零素理想是极大理想

设 $P=(p)$ 为非零素理想，故 $p\ne0$ 且非单位。若 $P\subseteq I=(a)$，则 $p=ab$。由素性，$a\in(p)$ 或 $b\in(p)$。前者给出 $I=P$；后者写 $b=pc$，由 $p=apc$ 用整环的消去律消去非零 $p$ 得 $ac=1$，从而 $I=R$。故 $P$ 极大。
