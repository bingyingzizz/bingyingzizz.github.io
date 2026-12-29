# 平展态射　`def.etale-morphism`　·　续页（第 2 页）
[在星图里打开](../#n=def.etale-morphism)　·　第 1 页 [nodes/def.etale-morphism.md](./def.etale-morphism.md)

## 陈述（续）
这里采用局部标准平展表示。设 $f:X\to Y$ 是概形态射。若对每个 $x\in X$ 都能取到 $f(x)$ 的仿射开邻域 $V=\operatorname{Spec}A$ 和 $x$ 的仿射开邻域 $U\subseteq f^{-1}(V)$，使 $U\to V$ 在 $V$ 上同构于
$$\operatorname{Spec}B\longrightarrow\operatorname{Spec}A,\qquad B=(A[T]/(g))_h,$$
就称 $f$ 为**平展态射**。这里的表示须满足以下条件。

- $g,h\in A[T]$，$g$ 首一。先取商环，再把 $h$ 的像及其各次幂用作分母作局部化。
- 若 $g=\sum_i a_iT^i$，则形式导数 $g'=\sum_{i\ge1}ia_iT^{i-1}$ 在 $B$ 中的像必须是单位。
- 所示态射由常数多项式给出的环同态 $A\to B$ 诱导。它在点上取素理想原像，在截面上拉回局部分式，见 `prop.spec-contravariant`。

> 续见 [nodes/def.etale-morphism.3.md](./def.etale-morphism.3.md)
