# 凸包　`def.convex-hull`
凸包：包含 $S$ 的最小凸集
layer 10 · 定义 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=def.convex-hull)　·　[节点索引](../index.md)

相关性质与结果 · [凸包的有限凸组合刻画](./prop.convex-hull-combinations.md)

设 $V$ 是实向量空间，$S\subseteq V$。记 $\mathcal C_S$ 为所有包含 $S$ 的凸集组成的族。$S$ 的**凸包**定义为

$$\operatorname{conv}(S)=\bigcap_{C\in\mathcal C_S}C.$$

## 为什么成立（入边，证明在 proofs/）
- [`def.convex-set`](../nodes/def.convex-set.md) 凸集：用到了定义 凸集　[proofs/e168.definition.md](../proofs/e168.definition.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.convex-hull.2.md)

refs: John A. Gubner, ECE 735 Course Notes (2020), §2.5, p. 20, The Convex Hull

## 说明
整个空间 $V$ 属于 $\mathcal C_S$。如何从 $S$ 中的点构造凸包里的每个点，见 `prop.convex-hull-combinations`。

引用：`def.convex-hull`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
