# 圆周均值推出面积均值　`prop.circle-to-area-mean`
圆周平均保持中心值的连续函数具有相同面积平均
layer 39 · 命题 · 调和函数 · 复变函数
[在星图里打开](../#n=prop.circle-to-area-mean)　·　[节点索引](../index.md)

所属主题 · [调和函数的均值性质](./thm.harmonic-mean-value.md)

设 $r>0$，$u$ 是闭圆盘 $\overline{B(a,r)}$ 的连续实值函数。若对每个 $0<\rho\le r$ 都有
$$u(a)=\frac1{2\pi}\int_0^{2\pi}u(a+\rho e^{i\theta})\,\mathrm d\theta,$$
则
$$u(a)=\frac1{\pi r^2}\iint_{B(a,r)}u(x,y)\,\mathrm dx\,\mathrm dy.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.circle-to-area-mean.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.circle-to-area-mean.4.md)

refs: Ahlfors, Complex Analysis, 3rd ed. (1979), Ch. 4 §6.2, Theorem 20, p. 165（圆周均值；面积平均由圆周均值沿半径积分得到）；王晓光《复变函数》，高等教育出版社，2025，§28.1（据出版社目录核对章节主题）

引用：`prop.circle-to-area-mean`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
