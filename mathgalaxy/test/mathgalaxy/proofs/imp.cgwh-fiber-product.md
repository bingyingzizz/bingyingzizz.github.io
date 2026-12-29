# 写成对角线的原像
`imp.cgwh-fiber-product` · 推出 · strong 边 · 根 `../`

`def.fibered-product` 纤维积 / 纤维余积 + `def.weak-hausdorff` 弱 Hausdorff 空间 + `def.k-topology` k-开、k-闭与 k-拓扑 + `prop.weak-hausdorff-k-closed` 弱 Hausdorff 的对角线与等值集 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.cgwh-fiber-product` 紧块的纤维积还是紧的

记两个映射为 $f : S\to X$、$g : S'\to X$。按 `def.fibered-product` 将纤维积写成**对角线的原像**：
$$S \times_{X} S' = \{(s, s') : f(s) = g(s')\} = (f, g)^{-1}\bigl(\Delta_{X}\bigr), \qquad (f,g) : S\times S' \longrightarrow X\times X .$$
- $S\times S'$ 由 `thm.tykhonov` 知是紧的，且不同点可在某个坐标分离，故为 Hausdorff 空间。
- 由 `prop.weak-hausdorff-k-closed`，$\Delta_{X}$ 是 $k$-闭的；
- 而 $k$-闭集沿**从紧 Hausdorff 空间出发**的连续映射的拉回是**闭**集（见 `def.k-topology`）：$(f,g)^{-1}(\Delta_{X})$ 在 $S\times S'$ 中闭。
于是 

> 续见 proofs/imp.cgwh-fiber-product.2.md
