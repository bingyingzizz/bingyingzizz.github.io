# 先在内部逐项积分，再取左极限
`imp.abel-alternating-harmonic` · 推出 · strong 边 · 根 `../`

`thm.leibniz-alternating-series` 交错级数的 Leibniz 判别法 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `thm.geometric-series` 几何级数 + `thm.power-series-analytic` 幂级数的逐项运算 + `prop.log-properties` 实对数的乘积公式与导数 + `def.log-function` 对数函数与 e + `prop.exp-properties` 指数函数的加法公式与复导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.abel-endpoint` Abel 第二定理 → `cor.abel-alternating-harmonic` 交错调和级数的和

处的差商，由 `prop.log-properties` 知其导数为 $1/(1+t)$。被积函数是上面一致收敛的几何级数的和，逐项积分定理已给出可积性。再由 `prop.exp-properties` 的 $\exp 0=1$ 与 `def.log-function` 得 $\log 1=0$，故可用 Newton–Leibniz 公式。令 $x\to1^-$，左侧由 `thm.abel-endpoint` 趋于端点级数之和，右侧由对数的连续性趋于 $\log 2$。
