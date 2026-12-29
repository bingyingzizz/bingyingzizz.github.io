# Lagrange 乘子法　`thm.lagrange-multiplier`
定理（Lagrange 乘子法）：约束极值的必要条件
layer 35 · 定理 · 多元微分 · 数学分析
[在星图里打开](../#n=thm.lagrange-multiplier)　·　[节点索引](../index.md)

设 $U \subseteq \mathbb{R}^{n}$ 开，$f : U \to \mathbb{R}$ 与 $g = (g_1, \ldots, g_m) : U \to \mathbb{R}^{m}$ 都是 $C^{1}$，$a \in U$ 满足

$$g(a) = 0, \qquad \operatorname{rank} Dg(a) = m$$

若 $a$ 是 $f$ 在约束集 $M := g^{-1}(0)$ 上的局部极值点，则存在 $\lambda = (\lambda_1, \ldots, \lambda_m) \in \mathbb{R}^{m}$ 使

$$\nabla f(a) = \sum_{i=1}^{m} \lambda_i \nabla g_i(a)$$

（$\lambda_i$ 叫 **Lagrange 乘子**。等价说法：$\nabla f(a) \in \operatorname{span}\{\nabla g_1(a), \ldots, \nabla g_m(a)\}$。）

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.lagrange-multiplier.2.md)

refs: H. C. Pinkham, Analysis, Convexity, and Optimization (2014), Theorem 28.3.9 and §28.5

> 说明见 `notes/thm.lagrange-multiplier.md`

引用：`thm.lagrange-multiplier`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
