# 沿逆元左平移拉回单位元处的交错型
`imp.lieg-evaluation` · 推出 · strong 边 · 根 `../`

`def.left-invariant-form` 左不变形式 + `def.lie-group` Lie 群 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.exterior-power-finite-free-basis` 有限自由模外幂的基 → `prop.left-invariant-form-evaluation` 左不变形式的求值同构

对左不变形式，在 $g$ 处使用 $L_{g^{-1}}^*\omega=\omega$ 即得逆映射公式。反过来，按该式定义的形式光滑，因为群乘法及取逆光滑，左平移的微分在坐标中由乘法对第二个变量的偏导数组成。由 $L_{(hg)^{-1}}\circ L_h=L_{g^{-1}}$ 及链式法则，$L_h^*\omega$ 在 $g$ 处等于 $\omega_g$。又 $L_e$ 为恒等映射，故求值与上述构造互逆，二者显然线性。由有限自由模外幂的基定理，取实数域上的余切空间，递增的 $k$ 元指标恰给出 $\binom nk$ 个基向量。
