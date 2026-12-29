# 绝对连续 $\implies \varepsilon$–$\delta$ 刻画（$\nu$ 有限时）
`imp.ac-epsilon-delta` · 推出 · strong 边 · 根 `../`

`def.absolute-continuity` 绝对连续 + `prop.ac-and-variations` 绝对连续与变差 + `prop.signed-finiteness` 符号测度与全变差的有限性 + `prop.total-variation-basics` 全变差的基本性质 + `prop.measure-basic` 测度的基本性质 → `thm.ac-epsilon-delta` 绝对连续的 ε–δ 刻画

设 $\nu$ 有限。必要性中，若 $\nu\ll\mu$，则 $|\nu|\ll\mu$ 且全变差有限。由 $|\nu(E)|\le|\nu|(E)$，只需对有限正测度证明估计。充分性直接对原符号测度验证。

**$(\Longleftarrow )$** 若 $\mu (E) = 0$，则对任意 $\varepsilon > 0$ 有 $\mu (E) < \delta$，于是 $|\nu (E)| \le \varepsilon$；令 $\varepsilon \to 0$ 得 $\nu (E) = 0$。

**$(\implies )$ 反证。** 设存在 $\varepsilon > 0$，使对**一切** $n$ 都能找到 $E_n \in \mathcal{M}$ 满足

$$\mu(E_n) < 2^{-n}, \quad  \nu(E_n) \ge \varepsilon$$

令

> 续见 proofs/imp.ac-epsilon-delta.2.md
