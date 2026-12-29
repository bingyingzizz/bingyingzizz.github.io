# Jacobi 矩阵　`def.jacobian`
Jacobi 矩阵
layer 26 · 定义 · 多元微分 · 数学分析
[在星图里打开](../#n=def.jacobian)　·　[节点索引](../index.md)

设 $U \subseteq \mathbb{R}^{n}$ 开，$f = (f_1, \ldots, f_m) : U \to \mathbb{R}^{m}$ 在 $a$ 处各偏导都存在。$f$ 在 $a$ 的 **Jacobi 矩阵**是

$$J_f(a) := \Bigl( \frac{\partial f_i}{\partial x_j}(a) \Bigr)_{\substack{1 \le i \le m \\ 1 \le j \le n}} \in M_{m \times n}(\mathbb{R})$$

若 $f$ 在 $a$ 可微，则 $J_f(a)$ 正是线性映射 $Df(a)$ 在标准基下的矩阵。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.jacobian.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.jacobian.3.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 9；Spivak, Calculus on Manifolds, Ch. 2；J. Lebl, Basic Analysis II: Introduction to Real Analysis, online edition, Proposition 8.3.9 and §8.3.4 (Jacobian matrix), https://www.jirka.org/ra/html/sec_svtheder.html

> 说明见 `notes/def.jacobian.md`

引用：`def.jacobian`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
