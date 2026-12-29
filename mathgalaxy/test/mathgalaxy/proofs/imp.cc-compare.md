# 在射影直线上核定符号并拉回完全旗丛
`imp.cc-compare` · 推出 · strong 边 · 根 `../`

`prop.matrix-conjugation-invariants` 共轭不变多项式的生成元 + `def.chern-class` 陈类 + `thm.chern-weil` 陈–Weil 同态 + `thm.splitting-principle` 分裂原理 + `thm.de-rham` de Rham 定理 + `thm.stokes` Stokes 定理 + `thm.smooth-partition-unity` 光滑单位分解 → `thm.chern-curvature-comparison` 陈类的曲率代表

由 `prop.matrix-conjugation-invariants`，行列式的各系数是共轭不变多项式，故由 `thm.chern-weil` 得到与联络无关且对拉回自然的类。直和联络的曲率为分块对角矩阵，故所得多项式相乘。只需先在线丛上核定第一陈类。

> 续见 proofs/imp.cc-compare.2.md
