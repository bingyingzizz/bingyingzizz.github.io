# 向量空间的 Hom 函子　`def.linear-hom-functor`　·　续页（第 2 页）
[在星图里打开](../#n=def.linear-hom-functor)　·　第 1 页 [nodes/def.linear-hom-functor.md](./def.linear-hom-functor.md)

## 陈述（续）
在向量空间范畴 $\mathbf{Vect}_K$ 中固定对象 $V$。**协变 Hom 函子**

$$\operatorname{Hom}_K(V,-):\mathbf{Vect}_K\to\mathbf{Vect}_K$$

在对象上 $U\mapsto\operatorname{Hom}_K(V,U)$，在态射上把 $T:U_1\to U_2$ 送到后复合 $T\circ(-):\operatorname{Hom}_K(V,U_1)\to\operatorname{Hom}_K(V,U_2)$。

固定 $W$。**反变 Hom 函子** $\operatorname{Hom}_K(-,W):\mathbf{Vect}_K^{\mathrm{op}}\to\mathbf{Vect}_K$ 在对象上 $U\mapsto\operatorname{Hom}_K(U,W)$，在态射上把 $T:U_1\to U_2$ 送到前复合 $(-)\circ T:\operatorname{Hom}_K(U_2,W)\to\operatorname{Hom}_K(U_1,W)$。

由 `prop.linear-hom-operations`，这两个 Hom 集都按逐点运算成为向量空间，复合对每个变量分别线性。固定 $T$ 时，前复合和后复合因而都是线性映射。

> 续见 [nodes/def.linear-hom-functor.3.md](./def.linear-hom-functor.3.md)
