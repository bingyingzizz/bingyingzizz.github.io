# 层 $\iff$ 把余极限变成极限
`imp.topos-sheaf-limits` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.sheaf` 层 + `def.canonical-topology` 标准拓扑 → `prop.topos-sheaf-limits` 拓扑斯上的层即保极限的预层

把给定的筛上相容族限制到这个小覆盖族，唯一粘成 $x\in F(X)$。对任意 $f:Y\to X$ 属于筛，把小覆盖族沿 $f$ 拉回，仍为小覆盖族。由相容性，$F(f)(x)$ 与原来给定的截面在拉回族上相同，故由已证的小族分离性在 $Y$ 上相等。唯一性也由小族保证。∎

> 检验大覆盖筛时，小的联合满子族提供粘合，沿筛中任意箭头拉回后应用分离性保证取回原来的局部数据。
