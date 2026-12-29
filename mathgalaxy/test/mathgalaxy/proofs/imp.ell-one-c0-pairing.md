# 截断后调整相位，再用坐标向量检验满射性
`imp.ell-one-c0-pairing` · 推出 · strong 边 · 根 `../`

`def.perfect-pairing` 完美配对 + `def.dual-banach` 连续对偶空间 + `thm.comparison-test` 比较判别法 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.monotone-convergence` 单调有界定理 → `prop.ell-one-c0-pairing` 完美配对可以只有一侧满射

由 $\sum |x_ny_n|\le\|x\|_1\|y\|_\infty$ 知配对良定义且有界。固定 $x$，对 $1\le n\le N$ 中满足 $x_n\ne0$ 的坐标取 $y_n=\overline{x_n}/|x_n|$，其余坐标取零，令 $N\to\infty$ 得第一侧定范。固定 $y$，依次以 $x=e_n$ 测试得另一侧定范，也就有非退化性。
任取 $\varphi\in Y^*$，令 $x_n=\varphi(e_n)$。对前 $N$ 个坐标作同样的相位选择，用线性性得 $\sum_{n=1}^N|x_n|\le\|\varphi\|$，故 $x\in\ell^1$。任意 $y\in c_0$ 的有限截断在上确界范数下趋于 $y$，由连续性得 $\varphi(y)=\sum x_ny_n$。
反之，$\psi(x)=\sum x_n$ 是 $X$ 上的有界线性泛函。若由某个 $y\in c_0$ 表示，则

> 续见 proofs/imp.ell-one-c0-pairing.2.md
