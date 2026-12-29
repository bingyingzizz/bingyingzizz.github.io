# 体积形式　`def.volume-form`　·　续页（第 2 页）
[在星图里打开](../#n=def.volume-form)　·　第 1 页 [nodes/def.volume-form.md](./def.volume-form.md)

## 陈述（续）
设 $M$ 是 $n$ 维光滑流形（允许带边）。**体积形式**是处处非零的最高次形式 $\omega\in\Omega^n(M)$，即每点 $\omega_p\ne0$。一般体积形式的定义不要求度量；正维时它给出定向，见 `prop.volume-form-orientation`。

若 $M$ 还带黎曼度量 $g$ 与指定定向，正维时由度量确定的**黎曼体积形式**在定向符号为 $\varepsilon=\pm1$ 的坐标卡中为
$$\mathrm dV_g=\varepsilon\sqrt{\det(g_{ij})}\,\mathrm dx^1\wedge\cdots\wedge\mathrm dx^n,\qquad g_{ij}=g(\partial_i,\partial_j).$$
等价地，在正向标准正交余标架 $\theta^1,\ldots,\theta^n$ 下，$\mathrm dV_g=\theta^1\wedge\cdots\wedge\theta^n$。零维时 $\mathrm dV_g$ 在每点取该点的定向符号。存在唯一性与换卡相容性见 `prop.riemannian-volume-form`。

> 续见 [nodes/def.volume-form.3.md](./def.volume-form.3.md)
