# 圆周指数函数的标准正交性　`prop.circle-exponential-orthogonality`
圆周指数函数的标准正交性
layer 37 · 命题 · Riemann 积分 · 数学分析
[在星图里打开](../#n=prop.circle-exponential-orthogonality)　·　[节点索引](../index.md)

所属主题 · [内积](./def.inner-product.md)

给定周期 $L>0$，记 $e_k(x)=e^{2\pi ikx/L}$，$k\in\mathbb Z$。这些函数以 $L$ 为周期，模为 $1$，满足 $e_j e_k=e_{j+k}$、$\overline{e_k}=e_{-k}$，并且对任意 $a\in\mathbb R$，
$$\frac1L\int_a^{a+L}e_j(x)\overline{e_k(x)}\,dx=\delta_{jk}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.circle-exponential-orthogonality.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.circle-exponential-orthogonality.4.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 2, §1.1, pp. 34–35（长度为 L 的区间上的 Fourier 系数与归一化）；E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 3, §1.2, p. 77（原书取周期 2π。此处对任意正周期直接积分）

引用：`prop.circle-exponential-orthogonality`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
