# 逐点同芽与覆盖上的分离性等价
`imp.stalk-separated` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `def.filtered-category` 滤过范畴 + `def.stalk` 茎与芽 + `def.separated-presheaf` 分离预层 → `prop.stalk-separated` 茎与分离预层

**（分离 $\implies$ 单射）** 设 $s, t \in T(U)$ 在每个茎中相等。则每个 $x \in U$ 有开邻域 $U_{x} \subseteq U$ 使 $s|_{U_{x}} = t|_{U_{x}}$；取全体这样的开集构成 $U$ 的覆盖，分离性给出 $s = t$。

**（单射 $\implies$ 分离）** 设 $s, t \in T(U)$ 在某个开覆盖的每支上相等。则对每个 $x \in U$，它们在含 $x$ 的某支上相等，故 $s_{x} = t_{x}$。由单射性 $s = t$。$\blacksquare$
