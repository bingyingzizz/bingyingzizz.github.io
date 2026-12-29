# 保度量 $+$ 无挠 $\implies$ 曲率张量的四条对称性
`imp.tu-curvature-symmetries` · 推出 · strong 边 · 根 `../`

`def.curvature-tensor` Riemann 曲率张量 + `def.affine-connection` 仿射联络 → `prop.curvature-tensor-symmetries` 曲率张量的对称性

**计数。** 令 $N=\binom n2$。由 (1)(2)(3)，满足这三条对称性的 $4$ 阶张量构成 $\operatorname{Sym}^2(\bigwedge^2T_p^*M)$，维数 $N(N+1)/2$。全反称化是带符号的排列平均。按前后两对指标的无序分组将二十四项分为三组，每组八项由已有对称性相等，三组的代表恰为第一比安基左端的三个循环项，故第一比安基等价于全反称化为零：即线性映射 $b:\operatorname{Sym}^2(\Lambda^2)\to\Lambda^4$ 的核。$b$ 满：任一 $4$-形式 $\omega$ 本身满足 (1)(2)(3) 且 $b(\omega)=\omega$。所以满足全部四条的张量空间维数是
$$\frac{N(N+1)}2-\binom n4=\frac{n^2(n^2-1)}{12}.$$
（$n=2,3,4$ 分别为 $1,6,20$。）$\blacksquare$
