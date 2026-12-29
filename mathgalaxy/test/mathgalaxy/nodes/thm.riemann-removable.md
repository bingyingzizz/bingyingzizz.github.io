# Riemann 可去奇点定理　`thm.riemann-removable`
Riemann 可去奇点定理
layer 41 · 定理 · Cauchy 理论 · 复变函数
[在星图里打开](../#n=thm.riemann-removable)　·　[节点索引](../index.md)

即使起初没有给出函数在中心附近的统一上界，也可以用下列增长条件判断能否全纯延拓。

设 $f$ 在 $B(a, r) \setminus \{a\}$ 上全纯，且

$$\lim_{z \to a} (z - a) f(z) = 0.$$
等价的说法是 $f(z) = o(|z - a|^{-1})$。

则 $a$ 是 $f$ 的**可去奇点**：存在 $f$ 在 $B(a, r)$ 上的全纯延拓。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.laurent-singularity`](../nodes/prop.laurent-singularity.md) Laurent 主部判别孤立奇点

- …另有出边，续页见 [第 4 页](./thm.riemann-removable.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.riemann-removable.2.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§9.4；Ahlfors, Complex Analysis, Ch. 4 · Complex Integration

> 说明见 `notes/thm.riemann-removable.md`

引用：`thm.riemann-removable`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
