# 圆盘单连通与去心平面上的对数模反例
`imp.q23-harmonic-conjugate-local` · 推出 · strong 边 · 根 `../`

`thm.harmonic-conjugate` 调和函数的共轭 + `def.harmonic-conjugate` 共轭调和函数 + `thm.chain-rule-multi` 多元链式法则 + `def.harmonic` 调和函数 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.mvt` Lagrange 中值定理 → `prop.harmonic-conjugate-local` 共轭调和函数局部存在

由 `thm.harmonic-conjugate`，开圆盘是凸集，同端点的两条道路可沿线段作固定端点的同伦，所以开圆盘单连通，单连通区域的存在定理可用于 $\Omega$ 内的每个开圆盘。整体的 $v$ 可能不存在。取 $u(z)=\log|z|$。在去心平面上 $u_x=x/(x^2+y^2)$、$u_y=y/(x^2+y^2)$，再求导相加得 $\Delta u=0$。若去心平面上有 `def.harmonic-conjugate` $v$，按 `thm.cauchy-riemann`，$v_x=-u_y$、$v_y=u_x$。沿单位圆令 $\varphi(t)=v(\cos t,\sin t)$，则由 `thm.chain-rule-multi` $\varphi^{\prime}(t)=u_y\sin t+u_x\cos t=1$。由 `thm.mvt` 应用于导数为零的实函数 $\varphi(t)-t$，

> 续见 proofs/imp.q23-harmonic-conjugate-local.2.md
