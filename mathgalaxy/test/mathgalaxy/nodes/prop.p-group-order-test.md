# 有限 p 群的元素阶判据　`prop.p-group-order-test`
有限 p 群的元素阶判据
layer 24 · 命题 · 代数结构 · 抽象代数
[在星图里打开](../#n=prop.p-group-order-test)　·　[节点索引](../index.md)

所属主题 · [p-群](./def.p-group.md)

固定素数 $p$。有限群 $G$ 是 $p$-群当且仅当每个元素的阶都是 $p$ 的幂，包括 $p^0=1$。

## 为什么成立（入边，证明在 proofs/）
- [`prop.cyclic-model`](../nodes/prop.cyclic-model.md) 循环子群与元素的阶 + [`thm.lagrange`](../nodes/thm.lagrange.md) Lagrange 定理 + [`prop.cauchy-group-order`](../nodes/prop.cauchy-group-order.md) Cauchy 素数阶元素定理 + [`thm.fundamental-arithmetic`](../nodes/thm.fundamental-arithmetic.md) 算术基本定理：用素数阶元素排除其他素因子　[proofs/imp.p-group-order-test.md](../proofs/imp.p-group-order-test.md)

- …另有入边，续页见 [第 2 页](./prop.p-group-order-test.2.md)

refs: J. S. Milne, Group Theory, v4.01, Corollary 4.14, p. 62

引用：`prop.p-group-order-test`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
