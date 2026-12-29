# 满态射是核对的余等化子，且沿任意箭头拉回仍然如此
`imp.topos-covering-epi` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.canonical-topology` 标准拓扑 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 → `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射

**$(\implies)$** 设 $R$ 是覆盖筛，$a,b:X\to Z$ 在 $\coprod X_i$ 上相等。则它们在 $R$ 上给出同一族，由 $\operatorname{Hom}(X,Z)\to\operatorname{Hom}(R,h_Z)$ 的单性得 $a=b$。故 $\coprod X_i\to X$ 满。$\blacksquare$
