# Schwartz 函数有界且可积　`lem.schwartz-integrable-bounded`
Schwartz 函数的各阶导数乘以 $x$ 的任意非负整数次幂后仍有界且可积
layer 32 · 引理 · Fourier 分析 · 实变函数
[在星图里打开](../#n=lem.schwartz-integrable-bounded)　·　[节点索引](../index.md)

设 $f\in\mathcal S(\mathbb R)$。则对一切 $n,k\in\mathbb N_0$，函数 $x\mapsto x^kf^{(n)}(x)$ 有界且关于 Lebesgue 测度绝对可积，并且

$$\int_{\mathbb R}|x|^k|f^{(n)}(x)|\,dx\ \le\ 2\,p_{n,k}(f)+2\,p_{n,k+2}(f),\qquad p_{n,k}(f):=\sup_x|x|^k|f^{(n)}(x)|.$$

特别地 $f$ 与 $f'$ 有界且在 $L^1(\mathbb R)$ 中。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.schwartz-integrable-bounded.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./lem.schwartz-integrable-bounded.4.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, §1.3, pp. 134–135（速降条件。积分上界由二次权重估计推出）

引用：`lem.schwartz-integrable-bounded`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
