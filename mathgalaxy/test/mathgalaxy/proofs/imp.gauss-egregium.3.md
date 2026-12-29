# Gauss 方程 + 结构方程 $\implies$ Gauss 曲率只依赖第一基本形式
`imp.gauss-egregium` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.structure-equations` 结构方程 + `prop.connection-antisymmetric` 联络形式反对称 + `prop.pullback-forms` 拉回（开集间） + `lem.adapted-frame` 适配标架的余标架展开 + `thm.gram-schmidt` Gram–Schmidt 正交化 → `thm.theorema-egregium` 绝妙定理

**从联络读出曲率。** 由 `thm.gauss-equation`，$\mathrm d\omega^1_{\ 2}=K\,\omega^1\wedge\omega^2$，其中 $K$ 正是两个主曲率之积。左边再取了一次导数，因此至多用到度量的二阶导数。

**局部等距。** 拉回目标侧的正交余标架所得的仍是正交余标架。由 `prop.pullback-forms`，拉回保持外积并与外微分交换。第一步的唯一性保证联络形式也随之拉回，故第二步等式两边同时拉回后，在源点读出的系数就是目标点的曲率。这里没有要求映射保向。

> 联络形式依赖余标架的选取，曲率系数却与选取无关。
