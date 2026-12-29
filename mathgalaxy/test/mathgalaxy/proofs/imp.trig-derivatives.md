# 对指数函数的奇偶分解求导
`imp.trig-derivatives` · 推出 · strong 边 · 根 `../`

`def.trig-function` 正弦与余弦 + `thm.euler-formula` Euler 公式 + `prop.exp-properties` 指数函数的加法公式与复导数 → `prop.trig-derivatives` 正弦与余弦的复导数

由 Euler 公式和级数的奇偶性，$2\cos z=\exp(iz)+\exp(-iz)$，$2i\sin z=\exp(iz)-\exp(-iz)$。对 $a=\pm i$，令 $k=ah$，则 $\exp(az)$ 的差商为 $a(\exp(az+k)-\exp(az))/k$，趋于 $a\exp(az)$。两式分别取差商极限即得结论。
