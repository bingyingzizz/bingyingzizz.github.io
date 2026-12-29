# 对关系子模取适配基，再由逐层维数恢复不变因子
`imp.pid-fg-module-structure` · 推出 · strong 边 · 根 `../`

`prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基 + `thm.first-iso-module` 模的第一同构定理 + `prop.isomorphism-dimension` 同构的维数判据 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.pid-prime-maximal` PID 的非零素理想是极大理想 + `prop.prime-ideal` 素理想与极大理想 → `thm.pid-fg-module-structure` PID 上有限生成模的结构

**恢复整个分解。** 若 $k>0$，首个非单位因子的任一素因子都整除后面的因子，因此 $k=\max_p c_1(p)$，无挠时该最大值为零。对每个 $p$，因指数沿整除链不降，恰有最后 $c_j(p)$ 个位置的指数至少为 $j$。这恢复所有指数，从而恢复各 $d_i$ 到相差单位。

> 续见 proofs/imp.pid-fg-module-structure.9.md
