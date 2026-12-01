# p 进整数的单位闭球刻画
`imp.mg4h1-p-adic-integer-ball` · 推出 · strong 边 · 根 `../`

`thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.bezout` Bézout 恒等式 → `prop.p-adic-integer-ball` p 进整数的单位闭球刻画

设已构造 $\mathbb Q_p$ 的延拓绝对值。因每个整数的 $p$ 进绝对值至多1且绝对值连续，闭包 $\mathbb Z_p$ 包含于闭单位球。反之取 $|x|_p\le1$，任意 $k\ge1$ 由 $\mathbb Q$ 稠密取 $r\in\mathbb Q$ 使 $|x-r|_p<p^{-k}$。强三角给 $|r|_p\le1$，故 $r=a/b$ 可取 $p\nmid b$。由 Bézout，存在整数 $c$ 使 $bc\equiv a\pmod{p^k}$，从而 $|r-c|_p\le p^{-k}$。强三角得 $|x-c|_p\le p^{-k}$。令 $k\to\infty$ 即 $x\in\overline{\mathbb Z}$。
