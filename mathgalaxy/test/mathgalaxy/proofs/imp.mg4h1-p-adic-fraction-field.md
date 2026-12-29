# p 进整数环的分式域
`imp.mg4h1-p-adic-fraction-field` · 推出 · strong 边 · 根 `../`

`prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `prop.p-adic-integers-ring` p 进整数构成子环 + `prop.fraction-field-universal` 分式域的构造与泛性质 → `cor.p-adic-fraction-field` p 进整数环的分式域

由分式域的泛性质，包含映射 $\mathbb Z_p\hookrightarrow\mathbb Q_p$ 唯一延拓为分式域到 $\mathbb Q_p$ 的嵌入。只需验证满射。

对任意 $x\in\mathbb Q_p^\times$，若 $|x|_p\le1$，则 $x\in\mathbb Z_p$；否则 $|x^{-1}|_p<1$，于是 $x^{-1}\in\mathbb Z_p\setminus\{0\}$，且 $x=1/x^{-1}$。零也在分式域中，故结论成立。
