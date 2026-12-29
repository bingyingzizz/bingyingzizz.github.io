# 表示函子　`def.representable`　·　续页（第 3 页）
[在星图里打开](../#n=def.representable)　·　第 1 页 [nodes/def.representable.md](./def.representable.md)　·　上一页 [nodes/def.representable.2.md](./def.representable.2.md)

## 陈述（续）
设 $\mathcal C$ 局部小，$F : \mathcal{C} \to \mathbf{Set}$ 是函子。

**（一）万有元素。** 对象 $X \in \mathcal{C}$ 连同一个元素 $s \in F(X)$ 叫对 $F$ **万有**，如果

$$\forall Y \in \mathcal{C},\ \forall t \in F(Y),\ \exists! \, f : X \to Y,\qquad F(f)(s) = t$$

这时也说 $F$ 被 $(X, s)$ **表示**。

**（二）可表示。** 若 $F \cong \operatorname{Hom}_{\mathcal{C}}(X, -)$，就说 $F$ 被 $X$ **表示**，$X$ 叫 $F$ 的**表示对象**。

> 续见 [nodes/def.representable.4.md](./def.representable.4.md)
