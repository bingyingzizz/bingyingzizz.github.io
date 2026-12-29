# 超限递归把选择函数展开成良序
`def-link.recursion-wellordering` · 推出 · strong 边 · 根 `../`

`thm.recursion-wellorder` 超限递归 + `thm.hartogs` Hartogs 定理 + `ax.choice` 选择公理 → `thm.wellordering` 良序定理

若 $X=\emptyset$，空关系就是良序。设 $X\ne\emptyset$，由选择公理取 $\mathcal P(X)\setminus\{\emptyset\}$ 上的选择函数 $c$，即对每个非空子集 $A\subseteq X$ 有 $c(A)\in A$。令 $\kappa := \aleph(X)$ 为 $X$ 的 Hartogs 序数（`thm.hartogs`：$\kappa$ 不能单射进 $X$）。

由 `thm.recursion-wellorder`，沿 $\alpha < \kappa$ 递归定义 $f(\alpha)$：若 $X \setminus f[\alpha] \ne \emptyset$，则 $f(\alpha) := c\bigl(X \setminus f[\alpha]\bigr)$；否则 $f(\alpha) := c(X)$。这样「按前段已取到的值定义下一步」是合法的集合构造，于是「一直取下去」这件事本身是一个对象而非过程。

> 续见 proofs/def-link.recursion-wellordering.2.md
