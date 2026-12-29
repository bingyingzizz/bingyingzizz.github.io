# Liouville 定理　`thm.liouville`
Liouville 定理
layer 43 · 定理 · Cauchy 理论 · 复变函数
[在星图里打开](../#n=thm.liouville)　·　[节点索引](../index.md)

整函数的全局增长速度限制了它可能含有的最高次幂。

若 $f$ 在 $\mathbb{C}$ 上全纯（这样的函数叫**整函数**），且存在常数 $M$ 使

$$|f(z)| \le M, \qquad \forall z \in \mathbb{C},$$

则 $f$ 是常数。

更一般地，若整函数 $f$ 满足 $|f(z)|\le C(1+|z|)^k$，其中 $C>0$ 且 $k$ 为非负整数，则 $f$ 是次数不超过 $k$ 的多项式（含零多项式）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.liouville.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.liouville.3.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§9.2；Ahlfors, Complex Analysis, Ch. 4 · Complex Integration

## 说明
有界性要求覆盖全平面。$e^z$ 在左半平面有界，却是非常数整函数；实轴上的 $\sin x$ 虽然有界，其复延拓在虚轴上无界。

引用：`thm.liouville`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
