# 唯一性定理　`thm.identity`
唯一性定理（解析延拓原理）
layer 44 · 定理 · Cauchy 理论 · 复变函数
[在星图里打开](../#n=thm.identity)　·　[节点索引](../index.md)

设 $f, g$ 在**区域** $\Omega$ 上全纯。若集合

$$Z := \{\, z \in \Omega : f(z) = g(z) \,\}$$

在 $\Omega$ 内有聚点，则 $f \equiv g$。等价地：若 $f$ 在 $\Omega$ 的一个子集上为零，且该子集在区域内部有聚点，则 $f \equiv 0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.identity.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.identity.3.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§11.3；Ahlfors, Complex Analysis (3rd ed.), Ch. 4 §3.2；Stein–Shakarchi, Complex Analysis, Ch. 2, Theorem 4.8

## 说明
在连通区域上，解析延拓一旦存在，就由任一在区域内有聚点的相等集唯一确定。只在边界处聚集不够。例如在 $\mathbb C\setminus\{0\}$ 上，零函数与 $\sin(1/z)$ 在 $1/(n\pi)$（$n\ge1$）处相等，这些点的唯一聚点 $0$ 不在区域内。

引用：`thm.identity`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
