# 底拓扑空间　`def.underlying-topological-space`　·　续页（第 2 页）
[在星图里打开](../#n=def.underlying-topological-space)　·　第 1 页 [nodes/def.underlying-topological-space.md](./def.underlying-topological-space.md)

## 陈述（续）
凝聚态集 $X$ 的**底拓扑空间** $X(\cdot)$ 取集合 $X(\ast)$（在单点空间处的截面），并赋予使所有映射

$$\widehat z:S\longrightarrow X(*),\qquad s\longmapsto X(s)(z),\quad z\in X(S),$$

都连续的**最细**拓扑。这里 $S$ 遍历界内紧 Hausdorff 空间，点 $s$ 视为态射 $*\to S$。

凝聚态集的态射 $\varphi:X\to Y$ 在单点空间上的映射 $\varphi_*:X(*)\to Y(*)$ 连续，因为 $\varphi_*\circ\widehat z=\widehat{\varphi_S(z)}$ 对每个 $z\in X(S)$ 成立。因此取底空间给出函子 $\mathrm{Cond}\to\mathbf{Top}$。

> 续见 [nodes/def.underlying-topological-space.3.md](./def.underlying-topological-space.3.md)
