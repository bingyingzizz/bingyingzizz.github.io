# 覆盖的加细　`def.refinement`　·　续页（第 2 页）
[在星图里打开](../#n=def.refinement)　·　第 1 页 [nodes/def.refinement.md](./def.refinement.md)

## 陈述（续）
设 $\mathcal{U} = \{ U_{i} \}_{i \in I}$ 与 $\mathcal{V} = \{ V_{s} \}_{s \in S}$ 都是 $X$ 的覆盖。$\mathcal{V}$ 是 $\mathcal{U}$ 的**加细**，如果每个 $V_{s}$ 都落在某个 $U_{i}$ 里：

$$\forall s \in S,\ \exists i \in I :\quad V_{s} \subseteq U_{i}.$$

不要求指标集相同；在选择公理下，可为每个 $s$ 选定一个 $i$，得到加细指标映射，但它既不要求单射也不要求满射。多个 $V_s$ 可以落在同一个 $U_i$ 里。

若 $\mathcal{V}$ 的成员全是开集（闭集），叫**开加细**（**闭加细**）；若 $\mathcal{V}$ 作为族局部有限（$\sigma$-局部有限、离散），就叫**局部有限加细**（相应地 $\sigma$-局部有限加细、离散加细）。

> 续见 [nodes/def.refinement.3.md](./def.refinement.3.md)
