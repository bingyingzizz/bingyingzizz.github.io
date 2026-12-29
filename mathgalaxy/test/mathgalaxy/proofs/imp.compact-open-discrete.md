# 比较两侧的基本开集
`imp.compact-open-discrete` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `def.product-topology` 积拓扑 → `prop.compact-open-discrete` 离散时函数空间是积

比较两边的基本开集。
- 若 $X$ 是离散空间，从紧 Hausdorff 空间出发的连续映射 $g : S \to X$ 的像 $g(S)$ 是**有限**集（紧 $\implies$ 有限，因为在离散空间 $X$ 中，单点开覆盖有有限子覆盖就只含有限个点）。按 `def.compact-open-topology`，紧开拓扑的子基开集为
$$W_{g,V} = \{\, f : X\to Y \;\mid\; f\bigl(g(S)\bigr)\subseteq V \,\} = \bigcap_{x \in F} \{\, f : f(x)\in V \,\},\qquad F := g(S).$$
- 按 `def.product-topology`，$\{f : f(x) \in V\}$ 正是**积拓扑**（$Y^{X} = \prod_{x\in X} Y$）下的基本开集（只有 $x$ 那个坐标被限制）。反之，每个这样的单坐标限制都来自单点空间的映射。离散空间出发的映射全都连续，所以恒等映射是同胚。∎
