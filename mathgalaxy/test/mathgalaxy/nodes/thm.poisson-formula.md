# Poisson 积分公式　`thm.poisson-formula`
Poisson 积分公式
layer 44 · 定理 · 调和函数 · 复变函数
[在星图里打开](../#n=thm.poisson-formula)　·　[节点索引](../index.md)

调和函数在圆内的取值由圆周上的取值决定，并且是圆周取值的带权平均，权函数就是 Poisson 核。

设 $u$ 在开圆盘 $B(0, R)$ 上调和。则对 $0 < r < R$ 与 $|z| < r$，

$$u(z) = \frac{1}{2\pi}\int_0^{2\pi} \frac{r^2 - |z|^2}{|r e^{i\theta} - z|^2}\, u(r e^{i\theta})\,\mathrm{d}\theta.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.poisson-formula.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.poisson-formula.4.md)

refs: Ahlfors, Complex Analysis, 3rd ed. (1979), Ch. 4 §6.3, Theorem 22, pp. 166–168（原书设函数在开圆盘内调和、在闭圆盘上连续）；王晓光《复变函数》，高等教育出版社，2025，§26.4（据出版社目录核对章节主题）

> 说明见 `notes/thm.poisson-formula.md`

引用：`thm.poisson-formula`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
