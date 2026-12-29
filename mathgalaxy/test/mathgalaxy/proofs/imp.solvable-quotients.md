# 比较子群与商群的导出列
`imp.solvable-quotients` · 推出 · strong 边 · 根 `../`

`def.quotient-group` 商群 + `def.derived-series` 导出列 + `prop.derived-series-functorial` 导出列与群同态 + `prop.derived-series-solvability` 可解性的导出列判据 → `thm.solvable-quotients` 可解群的子群、商群与扩张

**子群。** 由导出列与群同态的相容性，对 $H\le G$ 有 $H^{(k)}\le G^{(k)}$。故 $G^{(s)}=\{e\}$ 时，$H^{(s)}=\{e\}$。由导出列判据，$G$ 可解则 $H$ 可解。

**商群。** 记自然投影为 $\pi:G\to G/N$。应用同态像相容性的满射情形，
$$\pi(G^{(k)})=(G/N)^{(k)}.$$
故 $G$ 可解则其商群可解。

**扩张。** 若 $(G/N)^{(n)}=\{e\}$ 且 $N^{(m)}=\{e\}$，商群中的导出列等式给出 $G^{(n)}\le N$。由子群的导出列包含关系及递推定义，
$$G^{(n+m)}=(G^{(n)})^{(m)}\le N^{(m)}=\{e\}.$$
最后用导出列判据。

> 这个证明对子群、商群与扩张分别给出结论；导出列对任意群同态的行为见「导出列与群同态」。
