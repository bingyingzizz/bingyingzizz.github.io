# 全实轴上的仿射换元　`lem.integral-affine-real-line`
全实轴上的仿射换元
layer 34 · 引理 · Fourier 分析 · 实变函数
[在星图里打开](../#n=lem.integral-affine-real-line)　·　[节点索引](../index.md)

所属主题 · [复函数的积分](./def.integral-complex.md)

设 $h:\mathbb R\to\mathbb C$ 连续且绝对可积，$a,b\in\mathbb R$，$a\ne0$。则
$$\|h(a\,\cdot+b)\|_1=|a|^{-1}\|h\|_1,\qquad\int_{\mathbb R} h(ax+b)\,dx=|a|^{-1}\int_{\mathbb R}h(u)\,du.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.integral-affine-real-line.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./lem.integral-affine-real-line.4.md)

refs: R. Weikard, Real Analysis, MA 645/646 (March 25, 2024), §8.1.7, p. 51（一维仿射映射的 Jacobian 绝对值为 |a|。分别对原函数与模应用换元定理）；E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Proposition 1.1(ii)–(iii), pp. 132–133（原书对中等衰减函数作平移和正伸缩。此处用截断与收敛定理处理连续可积函数及负伸缩）

引用：`lem.integral-affine-real-line`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
