# Gauss 引理 $\Longrightarrow$ 二次互反律（数矩形里的整点）
`imp.gauss-qr-quadratic-reciprocity` · 推出 · strong 边 · 根 `../`

`lem.gauss-qr` Gauss 引理（二次剩余） + `lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据 + `thm.int-division` 整数的带余除法 → `thm.quadratic-reciprocity` 二次互反律

**③ 相加**。矩形 $\{1 \le i \le \frac{p-1}{2}\} \times \{1 \le j \le \frac{q-1}{2}\}$ 共有 $\frac{p-1}{2} \cdot \frac{q-1}{2}$ 个整点，且没有点落在直线上（$iq = jp$、$p \ne q$ 为素数、$i < p$，矛盾），故两和相加恰是这个数。代回 ①：$\left(\frac{q}{p}\right)\left(\frac{p}{q}\right) = (-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}$。

对 $-1$，Gauss 引理中全部 $P$ 项都越过 $p/2$。对 $2$，越过者有 $P-\lfloor p/4\rfloor$ 项，按 $p$ 模 $8$ 余 $1,3,5,7$ 分别为偶、奇、奇、偶，与 $(p^2-1)/8$ 同奇偶，故两条补充公式也成立。
