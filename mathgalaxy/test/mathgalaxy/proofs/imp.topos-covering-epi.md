# 满态射是核对的余等化子，且沿任意箭头拉回仍然如此
`imp.topos-covering-epi` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.canonical-topology` 标准拓扑 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 → `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射

**$(\Longleftarrow)$** 设 $p:\coprod X_i\to X$ 满，$R$ 是 $X_i\to X$ 生成的筛。对任意 $f:Y\to X$，由 `def.topos` 中余积的万有性，$\coprod X_i\times_XY\to Y$ 是 $p$ 的拉回，由 `prop.topos-is-pretopos` 它仍满，并且是其核对 $\coprod_{i,j}X_i\times_XX_j\times_XY$ 的余等化子。因此，一族在两两纤维积上相容的 $X_i\times_XY\to Z$ 唯一地来自一个 $Y\to Z$。它与 $f^{*}R$ 上的给定族处处一致，因为 $f^{*}R$ 的每个成员穿过某个 $X_i\times_XY$。故 $\operatorname{Hom}(Y,Z)\cong\operatorname{Hom}(f^{*}R,h_Z)$，由 `def.canonical-topology`，$R$ 是标准覆盖筛。

> 续见 proofs/imp.topos-covering-epi.2.md
