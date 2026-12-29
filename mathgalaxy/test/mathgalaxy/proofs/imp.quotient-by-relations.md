# 用核的正规性检验关系
`imp.quotient-by-relations` · 推出 · strong 边 · 根 `../`

`prop.group-normal-closure` 正规闭包的共轭生成刻画 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-universal` 商群的泛性质 → `prop.quotient-by-relations` 按关系取商的同态分解判据

由 `prop.group-normal-closure`，$N$ 是包含 $R$ 的最小正规子群。于是 `prop.quotient-group-construction` 给出满同态 $q$，且 $\ker q=N$。

由 `prop.quotient-group-universal`，所求分解存在当且仅当 $N\subseteq\ker u$，存在时唯一。这个包含关系蕴含 $R\subseteq\ker u$。反过来，若每个 $r\in R$ 都映到单位元，则 $R\subseteq\ker u$。由 `lem.group-hom-kernel-normal`，$\ker u$ 正规，故它也包含 $N$。
