# p 进整数构成子环
`imp.mg4h1-p-adic-integers-ring` · 推出 · strong 边 · 根 `../`

`def.p-adic-integers` p 进整数环 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 → `prop.p-adic-integers-ring` p 进整数构成子环

由 `def.p-adic-integers` 的定义，$\mathbb Z_p$ 是整数在 $\mathbb Q_p$ 中的闭包。任取 $x,y\in\mathbb Z_p$。对每个 $n\ge1$，按 $0,1,-1,2,-2,\ldots$ 的顺序，分别取首个满足 $|a_n-x|_p<1/n$ 的整数 $a_n$ 和首个满足 $|b_n-y|_p<1/n$ 的整数 $b_n$。闭包的定义保证它们存在。

由完备化上的域运算连续性，$a_n-b_n\to x-y$，$a_nb_n\to xy$。两列各项都是整数，故极限仍在闭包中。闭包还包含 $0,1$，所以它是子环，并继承域的无零因子性质。
