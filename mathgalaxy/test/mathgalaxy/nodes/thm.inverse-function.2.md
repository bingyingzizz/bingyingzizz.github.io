# 逆映射定理　`thm.inverse-function`　·　续页（第 2 页）
[在星图里打开](../#n=thm.inverse-function)　·　第 1 页 [nodes/thm.inverse-function.md](./thm.inverse-function.md)

## 陈述（续）
设 $U \subseteq \mathbb{R}^{n}$ 开，$f : U \to \mathbb{R}^{n}$ 是 $C^{1}$，$a \in U$ 且 $Df(a)$ **可逆**。

则存在 $a$ 的开邻域 $V \subseteq U$ 与 $f(a)$ 的开邻域 $W$，使限制 $f\bigl|_{V}$ 是 $V \to W$ 的**双射**。
其逆 $g := (f\bigl|_{V})^{-1} : W \to V$ 也是 $C^{1}$，并且对一切 $y \in W$

$$Dg(y) = \bigl( Df(g(y)) \bigr)^{-1}$$

若 $f$ 是 $C^k$ 映射（$1\le k\le\infty$），则局部逆也是 $C^k$。

> 续见 [nodes/thm.inverse-function.3.md](./thm.inverse-function.3.md)
