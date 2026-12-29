# Gauss 引理 $\Longrightarrow$ 二次互反律（数矩形里的整点）
`imp.gauss-qr-quadratic-reciprocity` · 推出 · strong 边 · 根 `../`

`lem.gauss-qr` Gauss 引理（二次剩余） + `lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据 + `thm.int-division` 整数的带余除法 → `thm.quadratic-reciprocity` 二次互反律

**① 计数的奇偶性。** 令 $P=(p-1)/2$，写 $iq=p m_i+r_i$（$1\le i\le P$，$0<r_i<p$）。Gauss 引理给出 $(q/p)=(-1)^\mu$，其中 $\mu$ 是 $r_i>p/2$ 的项数。把这些项换成 $p-r_i$ 后得到 $1,\ldots,P$ 的排列，因为 $iq\equiv\pm jq\pmod p$ 在此范围内只可能 $i=j$。每次替换改变奇偶性，且 $p,q$ 均为奇数，故 $\sum i\equiv\sum r_i+\mu\equiv\sum i-\sum m_i+\mu\pmod2$，即 $\mu\equiv\sum m_i\pmod2$。

> 续见 proofs/imp.gauss-qr-quadratic-reciprocity.2.md
