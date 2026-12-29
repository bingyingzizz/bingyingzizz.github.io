# 用公共压缩常数控制解与初值的各阶导数
`imp.smooth-autonomous-ode` · 推出 · strong 边 · 根 `../`

`prop.continuous-map-space-metric` 紧源函数空间的一致距离 + `thm.banach-fixed-point` 压缩映射原理 + `thm.neumann-series` Neumann 级数 → `thm.smooth-autonomous-ode` 光滑自治方程的初值问题

**初值依赖。** 在曲线空间的开邻域中，算子光滑，因紧球上的一致 Taylor 估计给出逐点求导再积分的各阶导数。设 $z_a$ 为不动点，则 $\|z_{a+h}-z_a\|_\infty\le\|h\|/(1-\varepsilon L)$。相减两个不动点方程并作一阶展开，余项为 $o(\|h\|)$，于是
$$(I-D_z\Phi)(z_{a+h}-z_a)=D_a\Phi\,h+o(\|h\|),$$
其中各导数均取在 $(a,z_a)$。因 $\|D_z\Phi\|\le\varepsilon L<1$，由 `thm.neumann-series` 可左乘有界逆，得到 $Dz_a=(I-D_z\Phi)^{-1}D_a\Phi$。为说明取逆光滑，记 $B(T)=(I-T)^{-1}$。当 $\|T\|<1$ 且 $H$ 足够小时，
$$B(T+H)-B(T)=B(T+H)H B(T).$$
逆的范数局部有界，故右侧为 $O(\|H\|)$。再代回一次，得导数 $DB(T)[H]=B(T)H B(T)$，余项为 

> 续见 proofs/imp.smooth-autonomous-ode.4.md
