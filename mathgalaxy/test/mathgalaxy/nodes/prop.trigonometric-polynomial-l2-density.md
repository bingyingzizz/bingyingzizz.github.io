# 三角多项式对圆周上 Riemann 可积函数的均方逼近　`prop.trigonometric-polynomial-l2-density`
三角多项式对圆周上 Riemann 可积函数的均方逼近
layer 39 · 命题 · Riemann 积分 · 数学分析
[在星图里打开](../#n=prop.trigonometric-polynomial-l2-density)　·　[节点索引](../index.md)

设 $f$ 是 $2\pi$ 周期复值函数，实部、虚部在 $[0,2\pi]$ 上均 Riemann 可积。给定 $\varepsilon>0$，存在三角多项式 $T(x)=\sum_{|k|\le K}b_ke^{ikx}$，使
$$\|f-T\|=\left(\frac1{2\pi}\int_0^{2\pi}|f(x)-T(x)|^2\,dx\right)^{1/2}<\varepsilon.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.trigonometric-polynomial-l2-density.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.trigonometric-polynomial-l2-density.5.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 3, §1.2, proof of Theorem 1.1, pp. 78–79, and Ch. 2, Lemma 3.2, p. 47（先以连续函数作均方逼近，再以三角多项式作一致逼近。此处分别用阶梯函数插值与复 Stone–Weierstrass 定理实现）

引用：`prop.trigonometric-polynomial-l2-density`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
