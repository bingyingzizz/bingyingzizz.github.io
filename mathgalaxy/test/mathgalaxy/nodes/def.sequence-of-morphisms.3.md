# 态射序列　`def.sequence-of-morphisms`　·　续页（第 3 页）
[在星图里打开](../#n=def.sequence-of-morphisms)　·　第 1 页 [nodes/def.sequence-of-morphisms.md](./def.sequence-of-morphisms.md)　·　上一页 [nodes/def.sequence-of-morphisms.2.md](./def.sequence-of-morphisms.2.md)

## 陈述（续）
设 $\mathcal{C}$ 是范畴。$\mathcal{C}$ 中的**（长）序列**是有序集 $(\mathbb{Z}, \le)$ 上的**交换图**，即函子 $K : (\mathbb{Z}, \le) \to \mathcal{C}$；展开写就是对象与态射

$$\cdots \longrightarrow K^{n-1} \xrightarrow{d^{n-1}} K^{n} \xrightarrow{d^{n}} K^{n+1} \longrightarrow \cdots$$

因 $(\mathbb{Z}, \le)$ 的任意两个对象之间至多一个态射，当 $n<m$ 时，复合 $d^{m-1} \circ \cdots \circ d^{n}$ 就是指标范畴中唯一的箭头 $n\to m$ 所对应的态射 $K^{n} \to K^{m}$。目标范畴中这两个对象之间还可能有别的态射。也称**态射序列**。

> 续见 [nodes/def.sequence-of-morphisms.4.md](./def.sequence-of-morphisms.4.md)
