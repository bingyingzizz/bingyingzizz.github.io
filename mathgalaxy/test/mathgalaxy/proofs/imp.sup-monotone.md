# 确界原理 $\implies$ 单调有界定理
`imp.sup-monotone` · 推出 · strong 边 · 根 `../`

`thm.real-ordered-field` ℝ 是完备有序域 + `prop.real-sup-approximation` 实数上确界的逼近判据 → `thm.monotone-convergence` 单调有界定理

设 $\{x_n\}$ 递增且有上界。令 $s := \sup_{n} x_n$ —— 由确界原理，这个上确界存在（集合非空且有上界）。

要证 $x_n \to s$。

给定 $\varepsilon > 0$。

由 `prop.real-sup-approximation`，存在 $N$ 使 $x_N > s - \varepsilon$。

由单调性，$n \ge N$ 时 $x_n \ge x_N > s - \varepsilon$；

又恒有 $x_n \le s$。

故 $n \ge N$ 时 $|x_n - s| < \varepsilon$。

递减且有下界的情形取 $\inf$ 同理。∎

> 从确界原理出发，可依次推出其余五种完备性条件，最后再推回确界原理。
