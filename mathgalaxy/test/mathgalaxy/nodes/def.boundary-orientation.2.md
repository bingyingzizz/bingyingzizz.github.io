# 边界的诱导定向　`def.boundary-orientation`　·　续页（第 2 页）
[在星图里打开](../#n=def.boundary-orientation)　·　第 1 页 [nodes/def.boundary-orientation.md](./def.boundary-orientation.md)

## 陈述（续）
设 $M$ 是 $n$ 维光滑带边流形，$n\ge1$，图卡取值于 $\{x^n\le0\}$。$M$ 的**定向**是在每个切空间 $T_pM$ 上选取一个定向，使每点附近都有处处为正的连续标架。

设 $p\in\partial M$。若 $\nu\in T_pM$ 在图卡中的末坐标分量满足 $\nu^n>0$，就称 $\nu$ 为**外向向量**。由 `prop.manifold-boundary`，这一条件与图卡无关。

对定向的 $M$，$\partial M$ 的**诱导定向**按外向向量在前规定。

- 当 $n\ge2$ 时，$T_p\partial M$ 的基 $(v_1,\ldots,v_{n-1})$ 为正，当且仅当 $(\nu,v_1,\ldots,v_{n-1})$ 是 $T_pM$ 的正向基。
- 当 $n=1$ 时，$\partial M$ 是零维流形。若 $\nu$ 是 $T_pM$ 的正向基，则点 $p$ 取正号，否则取负号。
这一规则不依赖外向向量的选取，见 `prop.boundary-orientation`。

> 续见 [nodes/def.boundary-orientation.3.md](./def.boundary-orientation.3.md)
