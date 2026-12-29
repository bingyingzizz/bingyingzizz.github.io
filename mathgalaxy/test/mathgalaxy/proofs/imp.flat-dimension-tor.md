# 沿平坦消解移维，并在投射消解上检测最后一个核
`imp.flat-dimension-tor` · 推出 · strong 边 · 根 `../`

`def.flat-dimension` 平坦维数 + `prop.tor-balanced` 挠积的双边算法 + `prop.tor-flat-vanishing` 平坦与挠积消失 + `prop.free-flat` 自由模平坦 + `thm.mod-enough-projectives` 足够多投射对象 → `prop.flat-dimension-tor` 平坦维数的挠积判据

令 $K_0=M$。沿平坦消解写出 $0\to K_{j+1}\to F_j\to K_j\to0$。由`prop.tor-balanced`的长正合列和`prop.tor-flat-vanishing`，对 $i\ge1$ 有 $\operatorname{Tor}_{i+1}(K_j,N)\cong\operatorname{Tor}_i(K_{j+1},N)$。若消解长至多 $n$，可补零至长 $n$，则 $K_n$ 平坦，移维 $n$ 次得到第二条。第二条蕴含第三条。

> 续见 proofs/imp.flat-dimension-tor.2.md
