# 用部分和的几何加权平均控制端点误差
`imp.abel-endpoint` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.power-series` 幂级数 + `thm.geometric-series` 几何级数 + `thm.comparison-test` 比较判别法 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.series-linearity` 收敛级数的线性组合 + `prop.limit-basic` 极限的基本性质 + `def.complex` 复数 ℂ + `prop.complex-triangle` 模长的三角不等式 → `thm.abel-endpoint` Abel 第二定理

（证明：把 $a_n = s_n - s_{n-1}$ 代入，约定首项之前的部分和为零。部分和序列因收敛而有界，乘以相应几何权后由几何级数比较知绝对收敛。因此分成两个级数并把第二个级数的指标平移一位，得到 $(1-x)\sum s_n x^n$。）
2. 由 $\sum a_n = s$ 收敛，$\{s_n\}$ 有界，

> 续见 proofs/imp.abel-endpoint.5.md
