# 在射影直线上核定符号并拉回完全旗丛
`imp.cc-compare` · 推出 · strong 边 · 根 `../`

`prop.matrix-conjugation-invariants` 共轭不变多项式的生成元 + `def.chern-class` 陈类 + `thm.chern-weil` 陈–Weil 同态 + `thm.splitting-principle` 分裂原理 + `thm.de-rham` de Rham 定理 + `thm.stokes` Stokes 定理 + `thm.smooth-partition-unity` 光滑单位分解 → `thm.chern-curvature-comparison` 陈类的曲率代表

在复射影直线上，用两张标准卡的坐标 $z$ 和 $w=1/z$，沿 $|z|=1$ 拼合两个单位圆盘。重叠处重言线丛的标架满足 $(w,1)=z^{-1}(1,z)$，故超平面线丛上相应的对偶基满足 $e_\infty=z e_0$。于是联络形式满足 $A_\infty=A_0+\mathrm dz/z$。曲率在各盘上为 $\mathrm dA$，两盘边界方向相反。由 Stokes 公式，$\int F=\oint_{|z|=1}(A_0-A_\infty)=-2\pi i$。乘以 $i/(2\pi)$ 恰得归一化的陈数 $1$。

> 续见 proofs/imp.cc-compare.3.md
