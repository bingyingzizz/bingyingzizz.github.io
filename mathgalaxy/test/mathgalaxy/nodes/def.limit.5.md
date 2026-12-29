# 极限/余极限　`def.limit`　·　续页（第 5 页）
[在星图里打开](../#n=def.limit)　·　第 1 页 [nodes/def.limit.md](./def.limit.md)　·　上一页 [nodes/def.limit.4.md](./def.limit.4.md)

## 陈述（续）
图 $D : I \to \mathcal{C}$ 的**极限**是 $D$ 上的一个锥 $(\varprojlim D,\ p_i)$，它满足如下泛性质：对任意锥 $(Y,\ g_i)$，存在**唯一**的态射 $g : Y \to \varprojlim D$ 使

$$p_i \circ g = g_i \qquad (i \in I)$$

等价地，下列由投影诱导的双射在 $Y$ 上自然（见 `def.representable`）

$$\operatorname{Hom}_{\mathcal{C}^{I}}(\Delta Y, D) \;\cong\; \operatorname{Hom}_{\mathcal{C}}(Y, \varprojlim D)$$

对偶地，$D$ 的**余极限** $\varinjlim D$ 的结构余锥诱导关于 $Y$ 的自然双射 $\operatorname{Hom}_{\mathcal{C}^{I}}(D, \Delta Y) \cong \operatorname{Hom}_{\mathcal{C}}(\varinjlim D, Y)$。

图的指标范畴 $I$ 按约定是小范畴，这样的极限也称**小极限**。$I$ 的对象和态射都只有有限多个时，相应的极限叫**有限极限**。余极限的说法相同。

> 续见 [nodes/def.limit.6.md](./def.limit.6.md)
