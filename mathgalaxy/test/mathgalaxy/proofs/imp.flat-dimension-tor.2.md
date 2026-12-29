# 沿平坦消解移维，并在投射消解上检测最后一个核
`imp.flat-dimension-tor` · 推出 · strong 边 · 根 `../`

`def.flat-dimension` 平坦维数 + `prop.tor-balanced` 挠积的双边算法 + `prop.tor-flat-vanishing` 平坦与挠积消失 + `prop.free-flat` 自由模平坦 + `thm.mod-enough-projectives` 足够多投射对象 → `prop.flat-dimension-tor` 平坦维数的挠积判据

反过来，由`thm.mod-enough-projectives`在反环上取投射消解。由于投射右模都是平坦右模，同样的移维将第三条化为 $\operatorname{Tor}_1(K_n,N)=0$ 对所有 $N$ 成立。于是 $K_n$ 平坦，截断即得长度至多 $n$ 的平坦消解。$n=0$ 时直接对 $K_0$ 使用判据。任何投射消解又是平坦消解，故有维数不等式。
