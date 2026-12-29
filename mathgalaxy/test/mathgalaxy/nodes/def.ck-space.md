# C(K,E)　`def.ck-space`
$C(K,E)$ 与一致度量
layer 22 · 定义 · C(K) 与 Stone–Weierstrass · 泛函分析
[在星图里打开](../#n=def.ck-space)　·　[节点索引](../index.md)

相关性质与结果 · [连续映射空间的一致度量](./prop.ck-uniform-metric.md) · [C(K,E) 完备](./thm.ck-complete.md)

设 $K$ 为拓扑空间，$(E,d)$ 为度量空间，记 $C(K, E)$ 为从 $K$ 到 $E$ 的所有连续映射构成的集合。当 $K$ 紧时，在这个集合上定义一致度量

$$\Delta(f, g) := \sup_{x \in K} d\bigl(f(x), g(x)\bigr) .$$

仍设 $K$ 紧。若 $E$ 赋范且 $d$ 由该范数诱导，则 $\Delta(f,g)=\|f-g\|_\infty$，其中 $\|f\|_\infty=\sup_{x\in K}\|f(x)\|$。当 $K=\emptyset$ 时，非负数中的空上确界取 $0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.ck-space.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.ck-space.3.md)

refs: J. R. Munkres, Topology, 2nd ed., §43, pp. 267–268（取紧定义域上连续函数的上确界距离）

> 说明见 `notes/def.ck-space.md`

引用：`def.ck-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
