# 从阶梯函数经连续周期函数过渡到三角多项式
`imp.trigonometric-polynomial-l2-density` · 推出 · strong 边 · 根 `../`

`prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.darboux-criterion` Darboux 判据 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-density` 三角多项式对圆周上 Riemann 可积函数的均方逼近

**用连续周期函数逼近。** 在每个分点周围取两两不交的短弧，其中 $0$ 和 $2\pi$ 视为同一分点。在每段短弧上沿弧长对两端的阶梯函数值作线性插值，弧外保留 $s$，得到连续周期函数 $g$。因 $|g|\le M$，若短弧总长为 $\ell$，则 $\|g-s\|^2\le4M^2\ell/(2\pi)$。令 $\ell$ 足够小，再用 `thm.minkowski`，即可使 $\|f-g\|$ 任意小。复值情形分别逼近实部与虚部，再用同一不等式合

> 续见 proofs/imp.trigonometric-polynomial-l2-density.4.md
