# Gauss 引理 $\Longrightarrow$ 二次互反律（数矩形里的整点）
`imp.gauss-qr-quadratic-reciprocity` · 推出 · strong 边 · 根 `../`

`lem.gauss-qr` Gauss 引理（二次剩余） + `lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据 + `thm.int-division` 整数的带余除法 → `thm.quadratic-reciprocity` 二次互反律

**② 两个和数的是什么**。固定 $i \le \frac{p-1}{2}$，矩形里满足 $j p < i q$ 的 $j \ge 1$ 恰有 $\lfloor iq/p \rfloor$ 个（因为 $0<i<p$ 且 $p,q$ 是不同素数，$iq/p$ 不是整数，又 $iq/p < q/2$，它们自动 $\le \frac{q-1}{2}$）。所以 $\sum_{i} \lfloor iq/p \rfloor$ 数的是直线 $p y = q x$ **下方**的整点数，$\sum_{j} \lfloor jp/q \rfloor$ 数**上方**的整点数。

> 续见 proofs/imp.gauss-qr-quadratic-reciprocity.3.md
