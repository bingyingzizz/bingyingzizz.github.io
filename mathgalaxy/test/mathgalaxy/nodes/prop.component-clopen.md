# 连通分量是闭开邻域之交　`prop.component-clopen`
紧 Hausdorff 空间中连通分量 = 闭开邻域之交
layer 11 · 命题 · Stone 与 Stonean · 拓扑学
[在星图里打开](../#n=prop.component-clopen)　·　[节点索引](../index.md)

所属主题 · [紧 Hausdorff 空间范畴](./def.chaus.md)

设 $S$ 是紧 Hausdorff 空间，$x\in S$。记 $\mathcal B_x$ 为所有包含 $x$ 的闭开子集组成的族。则 $x$ 的连通分量等于一切包含 $x$ 的闭开集之交：
$$C(x)=\bigcap_{K\in\mathcal B_x}K.$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.total-separation`](../nodes/prop.total-separation.md) 全分离与全不连通

- …另有出边，续页见 [第 4 页](./prop.component-clopen.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.component-clopen.2.md)

refs: Le Stum, An introduction to condensed mathematics, Proposition 2.2.6, p. 47

## 说明
在紧 Hausdorff 空间中，不同连通分量可用互补的闭开集分开。同一分量中的点不能这样分开。

引用：`prop.component-clopen`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
