# 对差分不等式相消求和
`imp.stolz-cesaro` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `prop.limit-order-preservation` 极限的保序性 → `thm.stolz-cesaro` Stolz–Cesàro 定理

**差分不等式。** 记 $\Delta u_n=u_{n+1}-u_n$。若 $y_n$ 严格递减，把 $(x_n,y_n)$ 换成 $(-x_n,-y_n)$，比值与差分比都不变，故下面设 $y_n$ 严格递增，即 $\Delta y_k>0$。设 $\alpha,\beta\in\mathbb R$，且 $k\ge N$ 时都有 $\alpha\le\Delta x_k/\Delta y_k\le\beta$。乘以 $\Delta y_k$，再对 $k=n,\ldots,m-1$ 求和，相邻项相消，得到对一切 $m>n\ge N$ 成立的

$$\alpha(y_m-y_n)\le x_m-x_n\le\beta(y_m-y_n).\qquad(1)$$

若只有一侧的界，则 (1) 中相应的一侧仍成立。

**$0/0$ 型。** $y_n$ 严格递增且趋于零，故 $y_n<0$。在 (1) 中固定 $n\ge N$，令 $m\to\infty$。由 `prop.limit-arithmetic` 的运算法则和 `prop.limit-order-preservation`，

$$-\alpha y_n\le-x_n\le-\beta y_n.$$

> 续见 proofs/imp.stolz-cesaro.2.md
