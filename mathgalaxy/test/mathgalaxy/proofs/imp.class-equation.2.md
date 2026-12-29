# 按共轭作用的轨道大小计数
`imp.class-equation` · 推出 · strong 边 · 根 `../`

`prop.action-partition` 轨道构成划分 + `prop.centralizer-stabilizer` 共轭作用的稳定子 + `thm.orbit-stabilizer` 轨道–稳定子定理 → `thm.class-equation` 类方程

一个共轭类只有一个元素，当且仅当每个 $g\in G$ 都满足 $gxg^{-1}=x$，即 $x\in Z(G)$。由轨道划分，单点类共贡献 $|Z(G)|$ 个元素，其余各类各选一个代表元 $x_i$，加总便得类方程。

> 设 $G$ 是有限群，$Z(G)$ 是它的中心，$x_1, \ldots, x_r$ 是**非中心共轭类**的一组代表元，$C_G(x)$ 是 $x$ 的中心化子（见 `def.centralizer`）。则

$$|G| = |Z(G)| + \sum_{i=1}^{r} \bigl[ G : C_G(x_i) \bigr]$$

其中每一项 $[G : C_G(x_i)]$ 都整除 $|G|$，且 $\ge 2$。

中心元素的中心化子等于 $G$，所以 $[G : C_G(x)] = 1$。这些单点共轭类合计贡献 $|Z(G)|$。把这一项单独列出后，求和中就只计非中心共轭类。
