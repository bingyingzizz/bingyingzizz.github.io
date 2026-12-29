# 在孤立零点周围用 Rouché 定理比较零点数
`imp.hurwitz` · 推出 · strong 边 · 根 `../`

`thm.rouche` Rouché 定理 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.evt` 最值定理 → `thm.hurwitz` Hurwitz 定理

由 Weierstrass 收敛定理，极限函数 $f$ 全纯。设 $f$ 不恒为零且 $f(z_0)=0$。在任给的 $z_0$ 的邻域内作如下构造。

**第一步：挖一个只含这个零点的小圆盘。** 不恒为零的全纯函数零点是孤立的，取 $r > 0$ 使 $\overline{B(z_0, r)} \subset \Omega$，且 $f$ 在 $\overline{B(z_0, r)}$ 内只有 $z_0$ 一个零点。令

$$m := \min_{|z - z_0| = r} |f(z)| > 0$$

（连续函数 $|f|$ 在紧圆周上取到最小值，而圆周上没有零点，所以这个最小值为正）。

**第二步：一致收敛让扰动变小。** 在紧集 $\overline{B(z_0, r)}$ 上 $f_k \rightrightarrows f$，故当 $k$ 充分大时，对圆周上每一点

$$|f_k(z) - f(z)| \le \|f_k - f\|_{\infty} < m \le |f(z)|.$$

> 续见 proofs/imp.hurwitz.2.md
