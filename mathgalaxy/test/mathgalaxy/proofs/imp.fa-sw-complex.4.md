# 利用共轭封闭将实部和虚部分别逼近
`imp.fa-sw-complex` · 推出 · strong 边 · 根 `../`

`thm.stone-weierstrass` Stone–Weierstrass 定理 + `def.subalgebra-separating` 子代数与分离点 + `def.complex` 复数 ℂ + `prop.ck-uniform-metric` 连续映射空间的一致度量 → `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形）

$\|g_n+ik_n-h\|_\infty\le\|g_n-\operatorname{Re}h\|_\infty+\|k_n-\operatorname{Im}h\|_\infty\to0.$
这就给出了在 $A$ 中一致收敛到 $h$ 的序列，所以 $h\in\bar A$。

> 若单位圆上的多项式 $p_n$ 一致趋于 $\bar z$，则沿逆时针方向有 $\left|\oint_{S^1}(p_n(z)-\bar z)\,dz\right|\le2\pi\|p_n-\bar z\|_\infty\to0$。但每个多项式都有原函数，故积分为零，而 $z=e^{i\theta}$ 给出 $\oint_{S^1}\bar z\,dz=2\pi i$。这说明只要求分离点还不够。
