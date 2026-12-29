# p 进整数的单位闭球刻画
`imp.mg4h1-p-adic-integer-ball` · 推出 · strong 边 · 根 `../`

`def.p-adic-integers` p 进整数环 + `def.p-adic-absolute-value` p 进绝对值 + `def.p-adic-valuation` 有理数上的 p 进赋值 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.bezout` Bézout 恒等式 + `thm.fundamental-arithmetic` 算术基本定理 + `def.congruence` 同余 → `prop.p-adic-integer-ball` p 进整数的单位闭球刻画

设已构造 $\mathbb Q_p$ 的延拓绝对值。因每个整数的 $p$ 进绝对值至多 $1$ 且绝对值连续，闭包 $\mathbb Z_p$ 包含于闭单位球。反之取 $|x|_p\le1$，任意 $k\ge1$ 由 $\mathbb Q$ 稠密取 $r\in\mathbb Q$ 使 $|x-r|_p<p^{-k}$。强三角不等式给出 $|r|_p\le1$，写成既约分数 $r=a/b$，其中 $b\ne0$。若 $p$ 整除 $b$，则 $p$ 不整除 $a$，与 $|r|_p\le1$ 矛盾。由 Bézout 等式取整数 $u,v$ 使 $bu+p^kv=1$，令 $c=au$，则 $bc\equiv a\pmod{p^k}$，从而 $|r-c|_p\le p^{-k}$。由强三角不等式得 $|x-c|_p\le p^{-k}$。令 $k\to\infty$ 即 

> 续见 proofs/imp.mg4h1-p-adic-integer-ball.2.md
