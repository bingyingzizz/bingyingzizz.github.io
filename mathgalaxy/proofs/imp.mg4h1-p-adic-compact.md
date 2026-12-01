# p 进整数环紧致
`imp.mg4h1-p-adic-compact` · 推出 · strong 边 · 根 `../`

`thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `lem.valuation-laws` p 进赋值的基本性质 → `thm.p-adic-compact` p 进整数环紧致

由定义 $\mathbb Z_p$ 为完备度量空间 $\mathbb Q_p$ 的闭子集，故完备。给定 $\varepsilon>0$，取 $k$ 使 $p^{-k}<\varepsilon$。整数稠密性给每个 $x\in\mathbb Z_p$ 一个整数 $a$ 使 $|x-a|_p\le p^{-k}$；令 $b\in\{0,\ldots,p^k-1\}$ 为 $a$ 模 $p^k$ 的代表，则 $|a-b|_p\le p^{-k}$。强三角得 $|x-b|_p<\varepsilon$。有限个 $\varepsilon$ 球覆盖，故全有界。完备且全有界的度量空间紧致。
