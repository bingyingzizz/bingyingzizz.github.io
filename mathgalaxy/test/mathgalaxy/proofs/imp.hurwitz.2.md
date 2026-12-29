# 在孤立零点周围用 Rouché 定理比较零点数
`imp.hurwitz` · 推出 · strong 边 · 根 `../`

`thm.rouche` Rouché 定理 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.evt` 最值定理 → `thm.hurwitz` Hurwitz 定理

**第三步：用 Rouché。** 在圆周 $|z - z_0| = r$ 上以 $f$ 为主项、以 $f_k - f$ 为扰动，Rouché 定理说 $f$ 与 $f + (f_k - f) = f_k$ 在这条圆周内部的零点数相同。

**第四步：区分两种假设。** 圆内有 $f$ 的零点 $z_0$，故所有充分大的 $k$ 都满足 $f_k$ 在该圆内有零点。圆盘取在任给邻域内，这就得到局部结论。

若每个 $f_k$ 都无零点，局部结论排除了 $f$ 不恒为零却有零点的情形。反过来，若局部结论失败，就有一个以 $z_0$ 为中心的小圆盘和一个子列，子列各项在盘内均无零点。极限在该点为零，由无零点版本知它在盘内恒为零，与非恒零全纯函数的零点孤立矛盾。
