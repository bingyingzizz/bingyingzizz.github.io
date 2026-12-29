# Cauchy 不等式　`thm.cauchy-inequality`
Cauchy 不等式
layer 42 · 定理 · Cauchy 理论 · 复变函数
[在星图里打开](../#n=thm.cauchy-inequality)　·　[节点索引](../index.md)

在开圆盘内取半径 $0<r<R$ 的同心圆，用圆上的函数值估计圆心的 $n$ 阶导数。估计中的因子为 $n!/r^n$，让 $r$ 趋近 $R$ 即可利用整个圆盘上的上界。

设 $f$ 在圆盘 $B(z_0, R)$ 上全纯，记

$$M(R) := \sup_{z \in B(z_0, R)} |f(z)|.$$

则对每个 $n = 0, 1, 2, \cdots$，

$$\left| f^{(n)}(z_0) \right| \le \frac{n!}{R^n}\,M(R).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cauchy-inequality.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.cauchy-inequality.3.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§9.1；Ahlfors, Complex Analysis, Ch. 4 · Complex Integration

## 说明
估计使用开圆盘上的上确界，可取值 $+\infty$。若已知整函数在全平面有统一上界，就能让半径任意增大，见 `thm.liouville`。

引用：`thm.cauchy-inequality`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
