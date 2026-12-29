# 证明两组基的乘积张成一个域
`imp.mg4h1-compositum-degree` · 推出 · strong 边 · 根 `../`

`cor.linear-full-rank` 秩与单满射判据 + `thm.steinitz` Steinitz 交换引理 + `def.compositum` 复合域 + `prop.field-domain` 域是整环 → `cor.compositum-degree` 有限复合域的次数上界

取 $K_1/F,K_2/F$ 的基 $(a_i),(b_j)$。在共同扩张内，所有 $a_i b_j$ 的 $F$-线性张成空间 $V$ 包含 $K_1,K_2$，因为两组基分别能展开 $1$。它对乘法封闭，因为两个基各自的乘积仍可在各自基中展开。共同扩域是整环，故其中的 $V$ 也是有限维含单位整环。对 $0\ne v\in V$，乘以 $v$ 的线性映射因无零因子而单射，由秩与单满射判据知它也满射，因而 $v^{-1}\in V$。故作为含两域的子域，$V$ 包含复合域。反之每个乘积都在复合域中，故 $V=K_1K_2$。由 `thm.steinitz`，其维数不超过生成族的长度 $[K_1:F][K_2:F]$。

> 同一扩域中的两个有限中间扩张 $K_1/F$、$K_2/F$ 满足 $[K_1K_2:F]\le[K_1:F][K_2:F]$。
