# 局部粘合的唯一性保证传递性
`imp.finest-sheaf-topology` · 推出 · strong 边 · 根 `../`

`def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `lem.yoneda` 米田引理 + `def.sieve` 筛 → `prop.finest-sheaf-topology` 使给定预层族成为层的最细拓扑

给定 $R$ 上的相容族 $t$。对 $f:Y\to X$ 属于 $S$，将族 $(t_{fg})_{g\in f^*R}$ 唯一粘为 $s_f\in F(Y)$。沿任何 $h$ 限制后所得截面和 $s_{fh}$ 在 $(fh)^*R$ 上相同，故相等。于是 $(s_f)$ 在 $S$ 上相容，可唯一粘为 $s\in F(X)$。若 $r\in R$，则对 $g\in r^*S$，有 $s|_{rg}=s_{rg}=t_{rg}$，中间的等式由恒等箭头属于 $(rg)^*R$ 得到。由 $r^*S$ 上的分离性，$s|_r=t_r$。任何粘合都必须限制为各 $s_f$，所以唯一。

取 $u=1_X$ 可知每个 $F$ 是层。反过来，任何使这些预层成为层的拓扑，其覆盖筛的所有拉回均满足上述双射，故该拓扑的覆盖筛都在上述拓扑中。
