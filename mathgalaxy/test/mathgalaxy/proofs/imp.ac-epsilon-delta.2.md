# 绝对连续 $\implies \varepsilon$–$\delta$ 刻画（$\nu$ 有限时）
`imp.ac-epsilon-delta` · 推出 · strong 边 · 根 `../`

`def.absolute-continuity` 绝对连续 + `prop.ac-and-variations` 绝对连续与变差 + `prop.signed-finiteness` 符号测度与全变差的有限性 + `prop.total-variation-basics` 全变差的基本性质 + `prop.measure-basic` 测度的基本性质 → `thm.ac-epsilon-delta` 绝对连续的 ε–δ 刻画

$$F_k = \bigcup_{n \ge k} E_n, \quad  F = \bigcap_k F_k$$

则 $\mu(F)\le\mu(F_k)\le\sum_{n\ge k}2^{-n}=2^{1-k}\to0$，故 $\mu(F)=0$。

另一方面 $\nu(F_k) \ge \nu(E_k) \ge \varepsilon$ 对一切 $k$ 成立；由 $\nu$ 有限与测度的上连续性（$F_k \searrow  F$，首项有限）得

$$\nu(F) = \lim_k \nu(F_k) \ge \varepsilon > 0$$

这与 $\nu \ll  \mu$（$\mu (F) = 0$ 应推出 $\nu (F) = 0$）矛盾。故这样的 $\varepsilon$ 不存在，即对每个 $\varepsilon > 0$ 都有对应的 $\delta$。∎
