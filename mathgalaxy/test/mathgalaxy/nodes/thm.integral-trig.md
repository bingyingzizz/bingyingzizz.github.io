# 三角有理函数的积分　`thm.integral-trig`
用留数计算三角有理函数的定积分
layer 46 · 定理 · 留数与辐角原理 · 复变函数
[在星图里打开](../#n=thm.integral-trig)　·　[节点索引](../index.md)

将 $\cos\theta$、$\sin\theta$ 的有理式在整圈上的积分用 $z = e^{i\theta}$ 换成单位圆上的围道积分，就化成了留数计算。

设 $R(u, v)$ 是 $u, v$ 的有理函数，且存在一种分式表示使分母在整个实单位圆上非零。则

$$\int_0^{2\pi} R(\cos\theta, \sin\theta)\,\mathrm{d}\theta = \oint_{|z| = 1} R\left( \frac{z + z^{-1}}{2},\ \frac{z - z^{-1}}{2 i} \right) \frac{\mathrm{d}z}{i z}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.integral-trig.2.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§23.2；Ahlfors, Complex Analysis, 3rd ed., Ch. 4, §5.3, case 1, pp. 155–156（单位圆代换与算例）

> 说明见 `notes/thm.integral-trig.md`

引用：`thm.integral-trig`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
