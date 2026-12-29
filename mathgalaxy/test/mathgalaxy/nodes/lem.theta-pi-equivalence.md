# θ~x 与 π~x/log x 等价　`lem.theta-pi-equivalence`
$\theta(x)\sim x\iff\pi(x)\sim x/\log x$
layer 33 · 引理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=lem.theta-pi-equivalence)　·　[节点索引](../index.md)

所属主题 · [素数计数函数](./def.prime-counting.md)

$\theta(x)\sim x$ 当且仅当 $\pi(x)\sim x/\log x$（$x\to\infty$）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.theta-pi-equivalence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.theta-pi-equivalence.3.md)

refs: Apostol, Introduction to Analytic Number Theory, Ch. 4；A. V. Sutherland, 18.785 Number Theory I, Fall 2025, Lecture 16, Theorem 16.6, p. 4, https://math.mit.edu/classes/18.785/2025/LectureNotes16.pdf

## 说明
两个方向都从 `lem.abel-theta-pi` 出发。余项积分分别由 $\int_{2}^{x}\mathrm{d}t/\log^{2}t=o(x/\log x)$ 和 $\int_{2}^{x}\mathrm{d}t/\log t=o(x)$ 控制。

引用：`lem.theta-pi-equivalence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
