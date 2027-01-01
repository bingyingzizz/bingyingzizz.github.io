# 在孤立零点周围用 Rouché 定理比较零点数
`imp.hurwitz` · 推出 · strong 边 · 根 `../`

`thm.rouche` Rouché 定理 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.evt` 最值定理 → `thm.hurwitz` Hurwitz 定理

**第三步：用 Rouché。** 在圆周 $|z - z_0| = r$ 上以 $f$ 为主项、以 $f_k - f$ 为扰动，Rouché 定理说 $f$ 与 $f + (f_k - f) = f_k$ 在这条圆周内部按重数计的零点总数相同。由严格不等式，圆周上 $|f_k|>0$，故边界也无零点。

**第四步：区分两种假设。** 若 $f(z_0)=0$，由非恒零全纯函数的零点孤立性，可在任给邻域内取以 $z_0$ 为中心的充分小闭圆盘，只含这个零点；前述计数恰为这个零点的重数。圆内有 $f$ 的零点 $z_0$，故所有充分大的 $k$ 都满足 $f_k$ 在该圆内有零点。圆盘取在任给邻域内，这就得到局部结论。

> 续见 proofs/imp.hurwitz.3.md
