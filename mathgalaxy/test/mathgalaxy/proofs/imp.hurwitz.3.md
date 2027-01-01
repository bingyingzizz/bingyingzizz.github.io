# 在孤立零点周围用 Rouché 定理比较零点数
`imp.hurwitz` · 推出 · strong 边 · 根 `../`

`thm.rouche` Rouché 定理 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.evt` 最值定理 → `thm.hurwitz` Hurwitz 定理

若每个 $f_k$ 都无零点，局部结论排除了 $f$ 不恒为零却有零点的情形。反过来，若局部结论失败，就有一个以 $z_0$ 为中心的小圆盘和一个子列，子列各项在盘内均无零点。极限在该点为零，由无零点版本知它在盘内恒为零，与非恒零全纯函数的零点孤立矛盾。
