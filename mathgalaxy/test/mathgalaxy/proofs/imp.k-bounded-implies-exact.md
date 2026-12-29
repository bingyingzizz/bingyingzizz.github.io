# 修正近似原像后求和
`imp.k-bounded-implies-exact` · 推出 · strong 边 · 根 `../`

`def.k-bounded-exact` K-有界正合 + `def.banach-ab-group` Banach 阿贝尔群 + `thm.geometric-series` 几何级数 + `def.dependent-choice` 依赖选择原理 → `prop.k-bounded-implies-exact` 相邻两条 K-有界 推出 正合

设复形按 $\cdots \to M^{n-1} \to M^{n} \to M^{n+1}$ 排列，微分有界，在 $M^{n-1}$ 与 $M^n$ 处 $K$-有界正合。取闭上链 $s \in M^{n}$。

先造一个范数受控的近似原像：给定 $\delta > 0$，由 $M^{n}$ 处的有界正合有 $u \in M^{n-1}$ 使 $\|s - d u\| \le \delta$。再对 $u$ 在 $M^{n-1}$ 处用有界正合，有 $v$ 使 $\|u - d v\| \le K \|d u\| + \delta$。令 $u' = u - d v$，则 $d u' = d u$，故 $\|s - d u'\| \le \delta$，且 $\|u'\| \le K(\|s\| + \delta) + \delta$。

> 续见 proofs/imp.k-bounded-implies-exact.2.md
