# 边缘算子　`def.simplicial-boundary`　·　续页（第 2 页）
[在星图里打开](../#n=def.simplicial-boundary)　·　第 1 页 [nodes/def.simplicial-boundary.md](./def.simplicial-boundary.md)

## 陈述（续）
取 $p\ge1$，设 $\sigma = [v_{0}, \ldots, v_{p}]$ 是有序 $p$-单纯形（$v_{0} < \cdots < v_{p}$）。它的**边缘**定义为

$$\partial_{p}\sigma := \sum_{i=0}^{p} (-1)^{i}\,[v_{0}, \ldots, \widehat{v_{i}}, \ldots, v_{p}],$$

其中帽子 $\widehat{v_{i}}$ 表示「删掉这个顶点」。因为 $C_{p}(K)$ 自由，这条公式线性延拓成唯一的群同态

$$\partial_{p} : C_{p}(K) \longrightarrow C_{p-1}(K).$$

另约定 $\partial_0=0$，负次链群及其边缘算子都为零。

记 $Z_{p} := \ker\partial_{p}$（**闭链**）、$B_{p} := \operatorname{im}\partial_{p+1}$（**边界群**）。两者的包含关系见 `prop.simplicial-boundary-square`。

> 续见 [nodes/def.simplicial-boundary.3.md](./def.simplicial-boundary.3.md)
