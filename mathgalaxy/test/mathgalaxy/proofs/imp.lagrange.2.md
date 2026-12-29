# 按等大的左陪集划分有限群
`imp.lagrange` · 推出 · strong 边 · 根 `../`

`def.subgroup` 子群 + `prop.quotient-partition` 等价类与划分 + `prop.group-basic` 群的基本性质 → `thm.lagrange` Lagrange 定理

**第二步：每个左陪集与 $H$ 等势。** 映射 $\varphi : H \to gH$，$h \mapsto gh$，有逆 $gh \mapsto h$（由 `prop.group-basic` 中的左消去律，$gh_1 = gh_2 \implies h_1 = h_2$）。故 $|gH| = |H|$。

**第三步：按陪集计数。** 设不同左陪集为 $g_1H, \ldots, g_k H$。由第一步 $G = \bigsqcup_{i} g_i H$，两边取基数并用第二步：

$$|G| = \sum_{i=1}^{k} |g_i H| = k \, |H|,$$

故 $|H| \mid |G|$ 且 $k = |G|/|H| = [G : H]$。∎

> 设 $H$ 是有限群 $G$ 的子群。则不同的左陪集构成 $G$ 的划分，且子群指数满足
$$|G|=[G:H]\,|H|.$$
特别地，$|H|$ 整除 $|G|$。

子群 $H$ 的左陪集把群分成等大的块。划分用到子群对乘法和取逆封闭，各块等大则由左平移是双射得到。
