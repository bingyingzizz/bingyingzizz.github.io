# 把长正合列拆成短正合列，再取秩的交错和
`imp.mv-euler-additivity` · 推出 · strong 边 · 根 `../`

`thm.mv-homology` Mayer–Vietoris（同调） + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.abelian-group-rank-additivity` 秩的可加性 → `prop.mv-euler-additivity` 开覆盖下的 Euler 示性数

**交错和。** 记 $r_j=\operatorname{rank}I_j$，则 $\operatorname{rank}G_j=r_{j+1}+r_j$，其中 $r_0=0$，且只有有限多个 $r_j$ 非零。于是
$$\sum_{j\ge0}(-1)^j\operatorname{rank}G_j=\sum_{j\ge0}(-1)^j(r_{j+1}+r_j)=r_0=0.$$
$G_{3p},G_{3p+1},G_{3p+2}$ 前的符号依次为 $(-1)^p,-(-1)^p,(-1)^p$，按 $p$ 收集即得 $h(X)-h(U)-h(V)+h(U\cap V)=0$。
