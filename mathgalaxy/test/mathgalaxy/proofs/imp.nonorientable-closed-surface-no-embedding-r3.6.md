# 上同调的二阶挠元与补集零次同调无挠矛盾
`imp.nonorientable-closed-surface-no-embedding-r3` · 推出 · strong 边 · 根 `../`

`thm.classification-surfaces` 闭曲面分类定理 + `prop.standard-polygon-homology` 标准配边多边形的同调 + `thm.universal-coefficients-cohomology` 上同调万有系数定理 + `prop.ext-abelian-groups` 阿贝尔群的 Ext + `thm.alexander-duality` Alexander 对偶定理 + `prop.h0-components` H₀ 与分支 + `prop.reduced-homology-properties` 约化同调的函子性 → `prop.nonorientable-closed-surface-no-embedding-r3` 闭不可定向曲面不能嵌入三维空间

**补集的零次同调无挠。** 由 `thm.alexander-duality`，在 $n=3,j=0$ 时
$$H^2(K;\mathbb Z)=\widetilde H^2(K;\mathbb Z)\cong\widetilde H_0(S^3\setminus K;\mathbb Z).$$
由 `prop.h0-components`，补集的普通零次同调是其道路连通分支生成的自由阿贝尔群；由 `prop.reduced-homology-properties`，约化零次同调是其中的子群（增广的核），故无非零挠元。矛盾。因此假设的拓扑嵌入不存在。
