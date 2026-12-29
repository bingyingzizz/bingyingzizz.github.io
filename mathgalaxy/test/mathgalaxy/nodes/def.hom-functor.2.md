# Hom 函子　`def.hom-functor`　·　续页（第 2 页）
[在星图里打开](../#n=def.hom-functor)　·　第 1 页 [nodes/def.hom-functor.md](./def.hom-functor.md)

## 陈述（续）
设 $\mathcal C$ 是局部小范畴。$\operatorname{Hom}_{\mathcal C}(X,Y)$ 是从 $X$ 到 $Y$ 的态射集。固定一个变量，得到两个取值于集合范畴的函子。

**固定源对象 $X$。** 协变函子 $\operatorname{Hom}_{\mathcal C}(X,-)$ 把 $v:Y\to Y'$ 送到后复合 $f\mapsto v\circ f$。

**固定目标对象 $Y$。** 反变函子 $\operatorname{Hom}_{\mathcal C}(-,Y)$ 把 $u:X'\to X$ 送到前复合 $f\mapsto f\circ u$，方向由 $X$ 指向 $X'$。

两种操作可以同时进行，给出
$$\operatorname{Hom}_{\mathcal C}(X,Y)\longrightarrow\operatorname{Hom}_{\mathcal C}(X',Y'),\qquad f\longmapsto v\circ f\circ u.$$
单位律保证恒等态射作用为恒等映射。结合律保证两种复合的次序无关，并保证连续两次作用等于复合态射的作用。

> 续见 [nodes/def.hom-functor.3.md](./def.hom-functor.3.md)
