# 曲面与参数化　`def.regular-surface`　·　续页（第 2 页）
[在星图里打开](../#n=def.regular-surface)　·　第 1 页 [nodes/def.regular-surface.md](./def.regular-surface.md)

## 陈述（续）
设 $U\subseteq\mathbb R^2$ 是开集，$r:U\to\mathbb R^3$ 是 $C^2$ 映射。若每个参数点 $p=(u,v)$ 都满足
$$r_u(p)\times r_v(p)\ne0,$$
就称 $r$ 是**正则参数曲面**。全微分 $\mathrm dr_p:T_pU\to\mathbb R^3$ 把 $\partial_u,\partial_v$ 分别送到 $r_u(p),r_v(p)$。其像是这一支的切向量空间，平移到 $r(p)$ 就得到切平面。

按参数的次序选取单位法向量
$$n(p)=\frac{r_u(p)\times r_v(p)}{\|r_u(p)\times r_v(p)\|}.$$
映射 $n:U\to S^2$ 称为 **Gauss 映射**。

> 续见 [nodes/def.regular-surface.3.md](./def.regular-surface.3.md)
