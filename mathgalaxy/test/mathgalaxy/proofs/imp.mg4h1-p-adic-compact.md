# p 进整数环紧致
`imp.mg4h1-p-adic-compact` · 推出 · strong 边 · 根 `../`

`def.p-adic-integers` p 进整数环 + `def.p-adic-absolute-value` p 进绝对值 + `def.p-adic-valuation` 有理数上的 p 进赋值 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `thm.int-division` 整数的带余除法 → `thm.p-adic-compact` p 进整数环紧致

由定义 $\mathbb Z_p$ 为完备度量空间 $\mathbb Q_p$ 的闭子集，其中每个 Cauchy 列先在 $\mathbb Q_p$ 中收敛，再由闭性知极限仍在 $\mathbb Z_p$，故完备。给定 $\varepsilon>0$，取 $k$ 使 $p^{-k}<\varepsilon$。整数稠密性给每个 $x\in\mathbb Z_p$ 一个整数 $a$ 使 $|x-a|_p\le p^{-k}$。用带余除法取 $b\in\{0,\ldots,p^k-1\}$ 为 $a$ 除以 $p^k$ 的余数，则 $|a-b|_p\le p^{-k}$。由强三角不等式得 $|x-b|_p<\varepsilon$。有限个 $\varepsilon$ 球覆盖，故全有界。完备且全有界的度量空间紧致。
