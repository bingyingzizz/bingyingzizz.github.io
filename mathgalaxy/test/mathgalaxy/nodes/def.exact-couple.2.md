# 正合偶　`def.exact-couple`　·　续页（第 2 页）
[在星图里打开](../#n=def.exact-couple)　·　第 1 页 [nodes/def.exact-couple.md](./def.exact-couple.md)

## 陈述（续）
设 $\mathcal{A}$ 是阿贝尔范畴，$D=(D^{p,q})$、$E=(E^{p,q})$ 是 $\mathcal{A}$ 中以 $\mathbb{Z}^2$ 为指标的两族对象（双分次对象；不要求直和 $\bigoplus D^{p,q}$ 存在）。一个**正合偶**是数据 $(D,E,i,j,k)$：

$$D \xrightarrow{\ i\ } D \xrightarrow{\ j\ } E \xrightarrow{\ k\ } D \xrightarrow{\ i\ } D ,$$

其中 $i,j,k$ 是各有固定双次数的态射族，且三个顶点处都正合：

$$\ker i = \operatorname{im} k, \qquad \ker j = \operatorname{im} i, \qquad \ker k = \operatorname{im} j .$$

此时 $d := j \circ k : E \to E$ 满足 $d^{2} = j\,(kj)\,k = 0$。**导出偶**是 $(D^{\prime}, E^{\prime}, i^{\prime}, j^{\prime}, k^{\prime})$，其中

$$D^{\prime} := \operatorname{im} i, \qquad E^{\prime} := H(E, d) = \ker d \big/ \operatorname{im} d ,$$

> 续见 [nodes/def.exact-couple.3.md](./def.exact-couple.3.md)
