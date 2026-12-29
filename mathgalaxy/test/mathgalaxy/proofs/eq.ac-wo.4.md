# 选择公理 $\iff$ 良序定理
`eq.ac-wo` · 等价 · strong 边 · 根 `../`

`ax.choice` 选择公理 → `thm.wellordering` 良序定理

1. 由 `ax.union` 取并集 $U = \bigcup F$，再由 `thm.wellordering` 取 $U$ 的一个良序 $\preceq$。
2. 对每个 $X \in F$：$X \ne \emptyset$ 且 $X \subseteq U$，所以 $X$ 是 $U$ 的非空子集，有 $\preceq$最小元 $m(X)$。
3. 定义 $f(X) = m(X)$。在 $F\times U$ 中分离出满足 $x=m(X)$ 的有序对 $(X,x)$ 即得函数图像，因为最小元唯一。则 $\operatorname{dom} f = F$ 且 $f(X) \in X$ 对一切 $X \in F$ 成立，即 $f$ 是 $F$ 的选择函数。

由 $F$ 的任意性，AC 成立。∎

> 选择公理给出选择函数，良序则让人能从每个非空子集中选出最小元。两者由此联系起来。
